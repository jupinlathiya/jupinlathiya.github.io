import { useState } from "react";
import user_info from "../../data/user_info.js";
import ProjectCard from "../ui/ProjectCard.jsx";
import ProjectModal from "../ui/ProjectModal.jsx";
import { FiSearch, FiLayers } from "react-icons/fi";

function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ["All", "Full-Stack", "AI & Real-Time Systems", "Frontend Application"];

  const filteredProjects = user_info.projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const isDefaultView = selectedCategory === "All" && !searchQuery.trim();
  const featuredProjects = isDefaultView ? filteredProjects.slice(0, 2) : [];
  const gridProjects = isDefaultView ? filteredProjects.slice(2) : filteredProjects;

  return (
    <section id="projects" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="space-y-2 md:space-y-3">
            <p className="section-kicker">Work</p>
            <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Selected projects
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Microservices architectures, event-driven notification pipelines, healthcare integration layers, and AI test monitoring tools.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-2xl bg-white/70 dark:bg-white/5 border border-white/70 dark:border-white/10 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 backdrop-blur-xl"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-4 mb-6 md:mb-10 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${
                selectedCategory === category
                  ? "btn-primary"
                  : "btn-ghost text-slate-600 dark:text-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="space-y-4 sm:space-y-6">
            {featuredProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured
                    onSelect={(proj) => setActiveModalProject(proj)}
                  />
                ))}
              </div>
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {gridProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={(proj) => setActiveModalProject(proj)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 text-center surface-card rounded-3xl">
            <FiLayers className="text-3xl text-cyan-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300">
              No projects found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Try adjusting your search query or category filter.
            </p>
          </div>
        )}

        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
}

export default ProjectsSection;
