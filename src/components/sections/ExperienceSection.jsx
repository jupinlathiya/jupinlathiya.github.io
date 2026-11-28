import user_info from "../../data/user_info.js";
import Reveal from "../ui/Reveal.jsx";
import { FiBriefcase, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 md:py-24 border-t border-zinc-200/70 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10 md:mb-14 space-y-3">
          <p className="section-label">02 / Experience &amp; Education</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight">
            Career progression
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Engineering cloud-native backend services, enterprise ERP platforms, MERN applications, and modern frontend systems.
          </p>
        </Reveal>

        {/* Work Experience */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <FiBriefcase className="text-blue-600 dark:text-blue-400 text-base" />
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              Work Experience
            </h3>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 pro-card rounded-2xl overflow-hidden">
            {user_info.experience.map((exp, idx) => {
              const isCurrent = exp.duration.toLowerCase().includes("present");
              return (
                <Reveal key={idx} delay={idx * 70}>
                  <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors">
                    {/* Left metadata column */}
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {exp.duration}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                            </span>
                            Current
                          </span>
                        )}
                      </div>

                      <h4 className="font-display text-lg font-bold text-zinc-950 dark:text-white tracking-tight">
                        {exp.position}
                      </h4>

                      <div className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {exp.company}
                      </div>

                      <div className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 pt-0.5">
                        <FiMapPin className="text-[11px]" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Right highlights & stack column */}
                    <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                      <ul className="space-y-2.5">
                        {exp.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed"
                          >
                            <FiArrowRight className="text-blue-600 dark:text-blue-400 text-xs shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.technologies.map((tech, tIdx) => (
                          <span key={tIdx} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="mt-12 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <FaGraduationCap className="text-blue-600 dark:text-blue-400 text-base" />
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {user_info.education.map((edu, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="h-full p-5 sm:p-6 rounded-xl pro-card pro-card-interactive flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {edu.duration}
                    </span>
                    <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-white leading-snug">
                      {edu.school}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-500 dark:text-zinc-400">Grade</span>
                      <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                        {edu.grade}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-zinc-500 dark:text-zinc-400 shrink-0">Affiliation</span>
                      <span className="text-right text-zinc-700 dark:text-zinc-300 truncate">
                        {edu.board}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
