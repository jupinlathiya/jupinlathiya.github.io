import user_info from "../../data/user_info.js";
import { FiAward, FiCode, FiStar, FiExternalLink } from "react-icons/fi";

function AchievementsSection() {
  const getAchievementIcon = (icon) => {
    switch (icon) {
      case "trophy":
        return <FiAward className="text-amber-400 text-2xl" />;
      case "code":
        return <FiCode className="text-cyan-400 text-2xl" />;
      default:
        return <FiStar className="text-violet-400 text-2xl" />;
    }
  };

  return (
    <section id="achievements" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-14 space-y-2 md:space-y-3">
          <p className="section-kicker">Achievements</p>
          <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Recognition
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Demonstrated algorithmic speed, structured data structure mastery, and contest rankings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
          {user_info.achievements.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5">
                    {getAchievementIcon(item.icon)}
                  </div>
                  <span className="chip">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 sm:mt-8 p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-display font-semibold text-slate-900 dark:text-white">Competitive profiles</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Explore solved algorithms on LeetCode &amp; CodeChef
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={user_info.main.leetcode}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <span>LeetCode</span>
              <FiExternalLink className="text-xs" />
            </a>
            <a
              href={user_info.main.codechef}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <span>CodeChef</span>
              <FiExternalLink className="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
