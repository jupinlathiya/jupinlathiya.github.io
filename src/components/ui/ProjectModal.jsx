import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX, FiCheckCircle, FiGithub, FiExternalLink, FiLayers } from "react-icons/fi";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-md"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] sm:max-h-[85vh] overflow-y-auto no-scrollbar rounded-t-3xl sm:rounded-3xl bg-white/95 dark:bg-[#0a0e1c]/95 border border-white/50 dark:border-white/10 p-5 sm:p-8 shadow-2xl shadow-cyan-500/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <FiX className="text-xl" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="chip">
            {project.category}
          </span>
        </div>

        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white mb-3 pr-8 tracking-tight">
          {project.title}
        </h2>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {project.highlights && (
          <div className="mb-6 space-y-3 bg-slate-50/80 dark:bg-white/5 p-4 sm:p-5 rounded-2xl border border-slate-200/70 dark:border-white/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FiLayers className="text-cyan-400" /> Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <FiCheckCircle className="text-cyan-400 text-sm shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="chip"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200/70 dark:border-white/10">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full text-slate-700 dark:text-slate-200"
            >
              <FiGithub className="text-base" />
              <span>View source</span>
            </a>
          )}
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full"
            >
              <FiExternalLink className="text-base" />
              <span>Visit site</span>
            </a>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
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
