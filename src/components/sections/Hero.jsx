import user_info from "../../data/user_info.js";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiZap } from "react-icons/fi";
import ThreeHeroGlobe from "../ui/ThreeHeroGlobe.jsx";

function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/90 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Full-Time Opportunities</span>
            </div>

            {/* Giant Highlighted Name Headline */}
            <div className="space-y-2">
              <div className="text-sm sm:text-base font-mono font-semibold text-cyan-600 dark:text-cyan-400 tracking-wider uppercase flex items-center gap-2">
                <FiZap className="text-cyan-500 animate-pulse" />
                <span>Hello, Welcome to my portfolio</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                I&apos;m{" "}
                <span className="gradient-text-ai drop-shadow-sm inline-block transform hover:scale-[1.02] transition-transform">
                  {user_info.main.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200 font-sans">
                {user_info.main.role}
              </h2>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl">
              {user_info.main.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Projects</span>
                <FiArrowRight className="text-base" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-semibold text-sm transition-all duration-200"
              >
                <FiMail className="text-base text-cyan-500" />
                <span>Contact Jupin</span>
              </a>

              {/* Social shortcuts */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={user_info.main.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:border-cyan-500/40 border border-slate-200 dark:border-slate-800 transition-all"
                  aria-label="GitHub Profile"
                >
                  <FiGithub className="text-lg" />
                </a>
                <a
                  href={user_info.main.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:border-cyan-500/40 border border-slate-200 dark:border-slate-800 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <FiLinkedin className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Three.js Neural Core */}
          <div className="lg:col-span-5 flex justify-center">
            <ThreeHeroGlobe />
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          {user_info.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl glass-panel flex flex-col justify-between hover:border-cyan-500/40 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono gradient-text-ai">
                {stat.value}
              </div>
              <div className="mt-1">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {stat.label}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
