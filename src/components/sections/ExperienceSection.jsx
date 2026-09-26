import user_info from "../../data/user_info.js";
import { FiBriefcase, FiCalendar, FiCheckCircle } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

function ExperienceSection() {
  return (
    <section id="experience" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-14 space-y-2 md:space-y-3">
          <p className="section-kicker">Experience</p>
          <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Career and education
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            A track record of engineering cloud-native backend services, MERN applications, and frontend UI libraries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200/70 dark:border-white/10">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
                <FiBriefcase className="text-lg" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Work experience
              </h3>
            </div>

            <div className="relative pl-5 sm:pl-8 space-y-4 sm:space-y-6 border-l border-cyan-400/30 ml-1.5 sm:ml-2">
              {user_info.experience.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[25px] sm:-left-[33px] top-7 w-3 h-3 rounded-full bg-white dark:bg-[#05060d] border-2 border-cyan-400 shadow-sm shadow-cyan-400/50" />

                  <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                      <div>
                        <h4 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                          {exp.position}
                        </h4>
                        <div className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                          {exp.company}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 chip">
                        <FiCalendar />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          <FiCheckCircle className="text-cyan-500 text-sm shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/70 dark:border-white/10">
                      {exp.technologies.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6 md:space-y-8">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200/70 dark:border-white/10">
              <div className="p-2 rounded-xl bg-violet-500/10 text-violet-400">
                <FaGraduationCap className="text-lg" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            <div className="space-y-5">
              {user_info.education.map((edu, idx) => (
                <div key={idx} className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card">
                  <span className="chip">
                    {edu.duration}
                  </span>

                  <h4 className="text-base font-display font-semibold text-slate-900 dark:text-white mt-3 mb-1">
                    {edu.school}
                  </h4>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                    {edu.degree}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-200/70 dark:border-white/10 text-sm">
                    <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                      <span>Grade</span>
                      <span className="font-semibold text-cyan-600 dark:text-cyan-400">{edu.grade}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                      <span>Affiliation</span>
                      <span className="font-medium text-slate-800 dark:text-slate-200">{edu.board}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
