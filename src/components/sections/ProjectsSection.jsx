import { useContext, useState } from "react";
import { AppContext } from "../../App.jsx";
import user_info from "../../data/user_info.js";
import ProjectCard from "../ui/ProjectCard.jsx";
import ProjectModal from "../ui/ProjectModal.jsx";
import ThreeProductPipeline from "../ui/ThreeProductPipeline.jsx";
import Reveal from "../ui/Reveal.jsx";
import { FiSearch, FiLayers, FiMove } from "react-icons/fi";

const PIPELINE_STAGES = [
  { id: 0, short: "Specs", detail: "01 · System Requirements & RBAC" },
  { id: 1, short: "Design", detail: "02 · PostgreSQL & API Contracts" },
  { id: 2, short: "Services", detail: "03 · NestJS + BullMQ + React/Vue" },
  { id: 3, short: "QA / CI", detail: "04 · Jest · JMeter · Docker CI/CD" },
  { id: 4, short: "Scale", detail: "05 · Socket.io & -35% Latency" },
];

function ProjectsSection() {
  const { theme } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [pipelineStage, setPipelineStage] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  const categories = ["All", "Full-Stack", "AI & Real-Time Systems", "Frontend Application"];

  const getCategoryCount = (cat) => {
    if (cat === "All") return user_info.projects.length;
    return user_info.projects.filter((p) => p.category === cat).length;
  };

  const filteredProjects = user_info.projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  const isDefaultView = selectedCategory === "All" && !searchQuery.trim();
  const featuredProjects = isDefaultView ? filteredProjects.slice(0, 2) : [];
  const gridProjects = isDefaultView ? filteredProjects.slice(2) : filteredProjects;

  return (
    <section
      id="projects"
      className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
          {/* Left: Title, Search & Filters */}
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="space-y-3">
              <p className="section-label">03 / Selected Work</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
                Systems &amp; Applications
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Production cloud ERP platforms, event-driven microservices, healthcare integrations, and full-stack web applications built end-to-end.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text"
                placeholder="Filter by name or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white dark:bg-[#121722] border border-slate-200/90 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors shadow-sm"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 shrink-0 ${
                      isSelected
                        ? "btn-solid"
                        : "btn-outline text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected
                          ? "text-slate-300 dark:text-slate-600"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {getCategoryCount(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: 3D Start-to-End Product Creation Pipeline */}
          <Reveal className="lg:col-span-5 relative" delay={100}>
            <div className="relative flex flex-col items-center">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg pro-card shadow-sm absolute top-1 right-0 z-20 animate-float-slow">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  {PIPELINE_STAGES[pipelineStage].detail}
                </span>
              </div>

              <ThreeProductPipeline
                theme={theme}
                activeStage={pipelineStage}
                autoCycle={autoCycle}
                onStageChange={setPipelineStage}
              />

              <div className="flex flex-wrap items-center justify-center gap-2 -mt-2">
                <div className="inline-flex items-center p-1 rounded-lg bg-white/90 dark:bg-[#121722] border border-slate-200 dark:border-slate-800 shadow-sm">
                  {PIPELINE_STAGES.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setAutoCycle(false);
                        setPipelineStage(stage.id);
                      }}
                      className={`px-2 py-1 rounded-md font-mono text-[10px] font-medium transition-colors ${
                        pipelineStage === stage.id
                          ? "bg-slate-900 dark:bg-slate-800 text-white shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      {stage.short}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                  title="Toggle auto-cycle or drag 3D pipeline"
                >
                  <FiMove className="text-xs" />
                  <span>{autoCycle ? "Auto" : "Paused"}</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {filteredProjects.length > 0 ? (
          <div
            key={`${selectedCategory}-${searchQuery}`}
            className="space-y-5 animate-fade-slide-up"
          >
            {featuredProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredProjects.map((project, idx) => (
                  <Reveal key={project.id} delay={idx * 70}>
                    <ProjectCard
                      project={project}
                      index={idx}
                      featured
                      onSelect={(proj) => setActiveModalProject(proj)}
                    />
                  </Reveal>
                ))}
              </div>
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {gridProjects.map((project, idx) => (
                  <Reveal key={project.id} delay={(idx % 3) * 70}>
                    <ProjectCard
                      project={project}
                      index={isDefaultView ? idx + 2 : idx}
                      onSelect={(proj) => setActiveModalProject(proj)}
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 text-center pro-card rounded-2xl animate-fade-slide-up">
            <FiLayers className="text-2xl text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
              No matching projects
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Try clearing your search query or switching category filters.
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
