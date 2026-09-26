import user_info from "../../data/user_info.js";

function SkillsSection() {
  return (
    <section id="skills" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-14 space-y-2 md:space-y-3">
          <p className="section-kicker">Skills</p>
          <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Tools and stack
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Categorized proficiency across languages, backend microservices, databases, DevOps, and modern frontend tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
          {user_info.skillCategories.map((cat, idx) => (
            <div key={idx} className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card space-y-3 sm:space-y-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs sm:text-sm px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/70 dark:bg-white/5 border border-cyan-400/15 text-slate-700 dark:text-slate-200 hover:border-cyan-400/40 transition-colors"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
