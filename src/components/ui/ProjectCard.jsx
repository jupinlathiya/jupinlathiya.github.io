import { FiExternalLink, FiGithub, FiCheckCircle, FiArrowUpRight } from "react-icons/fi";

function ProjectCard({ project, onSelect, featured = false }) {
  return (
    <div
      onClick={() => onSelect(project)}
      className={`group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl surface-card cursor-pointer ${
        featured ? "p-5 sm:p-8 md:min-h-[320px]" : "p-4 sm:p-6"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        <div className="flex items-center justify-between gap-2 mb-3 sm:mb-5">
          <span className="chip">
            {project.category}
          </span>

          <div className="flex items-center gap-1">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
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
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                aria-label="Visit Live Site"
                title="Visit Live Site"
              >
                <FiExternalLink className="text-lg" />
              </a>
            )}
          </div>
        </div>

        <h3 className={`font-display font-semibold text-slate-900 dark:text-white mb-2 sm:mb-3 tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors ${featured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>
          {project.title}
        </h3>

        <p className={`text-slate-600 dark:text-slate-400 leading-relaxed mb-4 ${featured ? "text-sm line-clamp-4" : "text-sm line-clamp-3"}`}>
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-4">
            <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
              <FiCheckCircle className="text-cyan-500 text-xs shrink-0 mt-0.5" />
              <span className={featured ? "line-clamp-3" : "line-clamp-2"}>
                {project.highlights[0]}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 pt-4 border-t border-slate-200/70 dark:border-white/10">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featured ? 6 : 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <FiArrowUpRight className="text-slate-400 group-hover:text-cyan-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>
    </div>
  );
}

export default ProjectCard;
