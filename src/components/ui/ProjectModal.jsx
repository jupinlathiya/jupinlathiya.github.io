import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX, FiCheck, FiGithub, FiExternalLink, FiLayers } from "react-icons/fi";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isProduction = Boolean(project.link && project.link !== "#");

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-zinc-950/75 backdrop-blur-sm animate-backdrop-fade"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] sm:max-h-[85vh] overflow-y-auto no-scrollbar rounded-t-2xl sm:rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          aria-label="Close modal"
        >
          <FiX className="text-lg" />
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            {project.category}
          </span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
            {isProduction ? "Production System" : "Open Source Project"}
          </span>
        </div>

        <h2
          id="project-modal-title"
          className="font-display text-2xl font-bold text-zinc-950 dark:text-white mb-3 pr-8 tracking-tight"
        >
          {project.title}
        </h2>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {project.highlights && (
          <div className="mb-6 space-y-3 bg-zinc-50 dark:bg-zinc-900/60 p-4 sm:p-5 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
              <FiLayers className="text-blue-600 dark:text-blue-400" />
              <span>Engineering Highlights</span>
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <FiCheck className="text-blue-600 dark:text-blue-400 text-sm shrink-0 mt-1" />
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech, idx) => (
              <span key={idx} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg"
            >
              <FiGithub className="text-sm" />
              <span>View source</span>
            </a>
          )}
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="btn-solid inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg"
            >
              <FiExternalLink className="text-sm" />
              <span>Visit live site</span>
            </a>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ProjectModal;
