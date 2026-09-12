import user_info from "../../data/user_info.js";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

function ExperienceSection() {
  return (
    <section id="experience" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
            <span>// WORK HISTORY & ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Professional Experience & Education
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            A track record of engineering cloud-native backend services, MERN applications, and frontend UI libraries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Work Experience Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
                <FiBriefcase className="text-xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Work Experience
              </h3>
            </div>

            {/* Timeline List */}
            <div className="relative pl-6 sm:pl-8 space-y-8 border-l-2 border-cyan-500/40 dark:border-cyan-500/30 ml-3 sm:ml-4">
              {user_info.experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Perfectly Centered Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-cyan-500 group-hover:bg-cyan-500 group-hover:scale-125 transition-all duration-300 shadow-sm shadow-cyan-500/50 z-10" />

                  <div className="p-6 rounded-2xl glass-panel group-hover:border-cyan-500/40 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {exp.position}
                        </h4>
                        <div className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                          {exp.company}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-xs font-mono text-slate-600 dark:text-slate-400 w-fit">
                        <FiCalendar className="text-cyan-500" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-4">
                      {exp.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          <FiCheckCircle className="text-cyan-500 text-sm shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/60 dark:border-slate-800/80">
                      {exp.technologies.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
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

          {/* Education Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
                <FaGraduationCap className="text-xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            <div className="space-y-6">
              {user_info.education.map((edu, idx) => (
                <div key={idx} className="p-6 rounded-2xl glass-panel border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/40 transition-all">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    {edu.duration}
                  </span>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-3 mb-1">
                    {edu.school}
                  </h4>

                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {edu.degree}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs">
                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Grade:</span>
                      <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono">{edu.grade}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Affiliation:</span>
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
