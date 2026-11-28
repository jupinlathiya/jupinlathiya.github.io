import { useState } from "react";
import user_info from "../../data/user_info.js";
import Reveal from "../ui/Reveal.jsx";

function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryNames = ["All", ...user_info.skillCategories.map((c) => c.name)];

  const visibleCategories =
    selectedCategory === "All"
      ? user_info.skillCategories
      : user_info.skillCategories.filter((c) => c.name === selectedCategory);

  const hasOddCount = visibleCategories.length > 1 && visibleCategories.length % 2 === 1;

  return (
    <section
      id="skills"
      className="py-16 md:py-24 border-t border-zinc-200/70 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="section-label">04 / Technical Stack</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight">
              Tools &amp; engineering capabilities
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Proficiency across backend microservices, distributed data layers, modern frontend frameworks, and testing infrastructure.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categoryNames.map((name) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(name)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 shrink-0 ${
                selectedCategory === name
                  ? "btn-solid"
                  : "btn-outline text-zinc-600 dark:text-zinc-300"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div key={selectedCategory} className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-slide-up">
          {visibleCategories.map((cat, idx) => {
            const isLastOdd = hasOddCount && idx === visibleCategories.length - 1;
            return (
              <Reveal
                key={cat.name}
                delay={(idx % 2) * 70}
                className={isLastOdd ? "md:col-span-2" : ""}
              >
                <div className="h-full p-5 sm:p-6 rounded-xl pro-card pro-card-interactive space-y-4">
                  <div className="flex items-baseline justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800/80 pb-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0">
                      {cat.skills.length} {cat.skills.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 hover:border-blue-500/40 transition-colors"
                      >
                        <span className="font-medium">{skill.name}</span>
                        <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                          {skill.level}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
