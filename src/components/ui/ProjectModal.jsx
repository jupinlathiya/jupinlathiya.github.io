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
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-backdrop-fade"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] sm:max-h-[85vh] overflow-y-auto no-scrollbar rounded-t-2xl sm:rounded-2xl bg-white dark:bg-[#121722] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <FiX className="text-lg" />
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            {project.category}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {isProduction ? "Production System" : "Open Source Project"}
          </span>
        </div>

        <h2
          id="project-modal-title"
          className="font-display text-2xl font-bold text-slate-950 dark:text-white mb-3 pr-8 tracking-tight"
        >
          {project.title}
        </h2>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {project.highlights && (
          <div className="mb-6 space-y-3 bg-slate-50 dark:bg-[#0b0e14]/70 p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FiLayers className="text-blue-600 dark:text-blue-400" />
              <span>Engineering Highlights</span>
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <FiCheck className="text-blue-600 dark:text-blue-400 text-sm shrink-0 mt-1" />
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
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

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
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
            className="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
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
