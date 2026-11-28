import user_info from "../../data/user_info.js";
import Reveal from "../ui/Reveal.jsx";
import { handleSpotlightMove } from "../../utils/spotlight.js";
import { FiAward, FiCode, FiStar, FiExternalLink, FiArrowUpRight } from "react-icons/fi";

function AchievementsSection() {
  const getAchievementIcon = (icon) => {
    switch (icon) {
      case "trophy":
        return <FiAward className="text-amber-600 dark:text-amber-400 text-lg" />;
      case "code":
        return <FiCode className="text-blue-600 dark:text-blue-400 text-lg" />;
      default:
        return <FiStar className="text-indigo-600 dark:text-indigo-400 text-lg" />;
    }
  };

  return (
    <section
      id="achievements"
      className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10 md:mb-12 space-y-3">
          <p className="section-label">05 / Recognition</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
            Competitive programming &amp; awards
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Verified algorithmic problem solving, data structure fluency, and contest rankings.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user_info.achievements.map((item, idx) => (
            <Reveal key={idx} delay={idx * 80}>
              <div
                onMouseMove={handleSpotlightMove}
                className="group h-full p-5 sm:p-6 rounded-xl pro-card pro-card-interactive spotlight-card flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                      {getAchievementIcon(item.icon)}
                    </div>
                    <span className="tech-tag">{item.badge}</span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <span>Verify profile</span>
                      <FiArrowUpRight className="text-sm" />
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-6 p-5 sm:p-6 rounded-xl pro-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                Competitive Programming Profiles
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Inspect verified submissions, contest ratings, and problem-solving history.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={user_info.main.leetcode}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
              >
                <span>LeetCode</span>
                <FiExternalLink className="text-xs" />
              </a>
              <a
                href={user_info.main.codechef}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
              >
                <span>CodeChef</span>
                <FiExternalLink className="text-xs" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AchievementsSection;
