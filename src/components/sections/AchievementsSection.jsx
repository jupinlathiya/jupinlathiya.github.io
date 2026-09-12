import user_info from "../../data/user_info.js";
import { FiAward, FiCode, FiStar, FiExternalLink } from "react-icons/fi";

function AchievementsSection() {
  const getAchievementIcon = (icon) => {
    switch (icon) {
      case "trophy":
        return <FiAward className="text-amber-400 text-2xl" />;
      case "code":
        return <FiCode className="text-cyan-500 text-2xl" />;
      default:
        return <FiStar className="text-indigo-400 text-2xl" />;
    }
  };

  return (
    <section id="achievements" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
            <span>// COMPETITIVE PROGRAMMING & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Honors & Problem Solving
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Demonstrated algorithmic speed, structured data structure mastery, and contest rankings.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {user_info.achievements.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-panel hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 w-fit">
                    {getAchievementIcon(item.icon)}
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* LeetCode & CodeChef Quick Links */}
        <div className="mt-10 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-600 dark:text-cyan-400">
              <FiCode className="text-xl" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Competitive Coding Profiles</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Explore solved algorithms on LeetCode &amp; CodeChef
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={user_info.main.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-mono text-cyan-600 dark:text-cyan-400 border border-slate-300 dark:border-slate-700 transition-all"
            >
              <span>LeetCode Profile</span>
              <FiExternalLink className="text-xs" />
            </a>
            <a
              href={user_info.main.codechef}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-mono text-amber-600 dark:text-amber-400 border border-slate-300 dark:border-slate-700 transition-all"
            >
              <span>CodeChef Profile</span>
              <FiExternalLink className="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
