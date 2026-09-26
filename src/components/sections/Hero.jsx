import user_info from "../../data/user_info.js";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import ThreeHeroGlobe from "../ui/ThreeHeroGlobe.jsx";

function Hero() {
  return (
    <section id="hero" className="relative pt-24 pb-12 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4 md:gap-7">
            <div className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 md:px-3.5 md:py-1.5 bg-white/60 dark:bg-white/5 border border-cyan-400/30 shadow-sm shadow-cyan-500/10 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-[11px] md:text-xs font-medium text-slate-600 dark:text-slate-300">
                {user_info.main.availability}
              </span>
            </div>

            <div className="space-y-2 md:space-y-4">
              <p className="section-kicker">Software engineer</p>
              <h1 className="font-display text-[2.05rem] leading-[1.05] sm:text-6xl lg:text-7xl font-bold tracking-tight sm:leading-[0.95] text-slate-900 dark:text-white">
                <span className="block text-lg sm:text-3xl font-serif italic font-normal text-slate-500 dark:text-slate-400 mb-1.5 sm:mb-3">
                  Hello, I&apos;m
                </span>
                <span className="gradient-text-ai">{user_info.main.name}</span>
              </h1>
              <h2 className="text-[15px] sm:text-xl font-medium text-slate-600 dark:text-slate-300 max-w-xl">
                {user_info.main.role}
              </h2>
            </div>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              {user_info.main.description}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 w-full sm:w-auto">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-sm font-semibold"
              >
                <span>Explore work</span>
                <FiArrowRight className="text-sm" />
              </a>

              <a
                href="#contact"
                className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-400/40 transition-colors"
              >
                <FiMail className="text-sm text-cyan-500" />
                <span>Get in touch</span>
              </a>

              <div className="flex items-center justify-center sm:justify-start gap-2 pt-0.5 sm:pl-1">
                <a
                  href={user_info.main.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 sm:p-3 rounded-full btn-ghost text-slate-600 dark:text-slate-300 hover:text-cyan-400 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <FiGithub className="text-lg" />
                </a>
                <a
                  href={user_info.main.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 sm:p-3 rounded-full btn-ghost text-slate-600 dark:text-slate-300 hover:text-cyan-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <FiLinkedin className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <ThreeHeroGlobe />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 w-full mt-8 md:mt-16">
          {user_info.stats.map((stat, idx) => (
            <div
              key={idx}
              className="surface-card rounded-xl sm:rounded-2xl p-3.5 sm:p-5"
            >
              <div className="font-display text-xl sm:text-3xl font-bold gradient-text-ai tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 sm:mt-2 text-[12px] sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
