import { FiFolder, FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";

function ProjectCard({ project, onSelect }) {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group relative flex flex-col justify-between rounded-2xl p-6 glass-panel hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Top Accent Gradient Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500 font-mono">
              <FiFolder className="text-lg" />
            </div>
            <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="View Code on GitHub"
                title="View Code on GitHub"
              >
                <FiGithub className="text-lg" />
              </a>
            )}
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Visit Live Site"
                title="Visit Live Site"
              >
                <FiExternalLink className="text-lg" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors mb-2.5">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4 font-normal">
          {project.description}
        </p>

        {/* Highlights Preview */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-4 space-y-1.5">
            <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
              <FiCheckCircle className="text-cyan-500 text-xs shrink-0 mt-0.5" />
              <span>{project.highlights[0]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Tech Stack Pills */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
        {project.technologies.map((tech, idx) => (
          <span
            key={idx}
            className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;
