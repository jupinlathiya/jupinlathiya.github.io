import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import { handleSpotlightMove } from "../../utils/spotlight.js";

function ProjectCard({ project, index, onSelect, featured = false }) {
  const isProduction = Boolean(project.link && project.link !== "#");
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      onClick={() => onSelect(project)}
      onMouseMove={handleSpotlightMove}
      className={`group relative flex flex-col justify-between rounded-xl pro-card pro-card-interactive spotlight-card cursor-pointer ${
        featured ? "p-6 sm:p-7" : "p-5 sm:p-6"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
              {indexLabel}
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-300 truncate">
              {project.category}
            </span>
            <span
              className={`hidden sm:inline-flex items-center font-mono text-[10px] px-2 py-0.5 rounded border ${
                isProduction
                  ? "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700"
              }`}
            >
              {isProduction ? "Production" : "Open Source"}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="View Code on GitHub"
                title="View Code on GitHub"
              >
                <FiGithub className="text-base" />
              </a>
            )}
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-md text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Visit Live Site"
                title="Visit Live Site"
              >
                <FiExternalLink className="text-base" />
              </a>
            )}
          </div>
        </div>

        <h3
          className={`font-display font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${
            featured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 ${
            featured ? "line-clamp-3" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-5 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-zinc-800/80">
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400 mr-1.5">
                Impact:
              </span>
              {project.highlights[0]}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featured ? 5 : 4).map((tech, idx) => (
            <span key={idx} className="tech-tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > (featured ? 5 : 4) && (
            <span className="font-mono text-[11px] px-1.5 py-0.5 text-zinc-400 dark:text-zinc-500">
              +{project.technologies.length - (featured ? 5 : 4)}
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0 transition-colors">
          <span className="hidden sm:inline">Details</span>
          <FiArrowUpRight className="text-sm group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </article>
  );
}

export default ProjectCard;
