import { useState } from "react";
import user_info from "../../data/user_info.js";
import { AnimatedStatValue, Reveal } from "../ui/Reveal.jsx";
import ThreeHeroArchitecture from "../ui/ThreeHeroArchitecture.jsx";
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiCode,
  FiMove,
} from "react-icons/fi";

const FLOW_MODES = [
  {
    id: "sync",
    label: "Microservices",
    topBadge: "API Gateway -> Services",
    bottomBadge: "PostgreSQL · Redis · -35% Latency",
    dotColor: "bg-blue-500",
  },
  {
    id: "async",
    label: "Event Bus",
    topBadge: "Event Emit -> BullMQ",
    bottomBadge: "Workers · Email / SMS / Retry",
    dotColor: "bg-amber-500",
  },
  {
    id: "e2e",
    label: "Product E2E",
    topBadge: "Specs -> Build -> QA",
    bottomBadge: "Docker CI/CD -> Live Telemetry",
    dotColor: "bg-violet-500",
  },
];

function Hero({ theme }) {
  const [flowMode, setFlowMode] = useState("sync");
  const activeMode = FLOW_MODES.find((m) => m.id === flowMode) || FLOW_MODES[0];

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Staggered Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div
              className="animate-fade-slide-up inline-flex flex-wrap items-center gap-2.5 rounded-full px-3 py-1 bg-white dark:bg-[#121722] border border-slate-200/90 dark:border-slate-800 shadow-sm"
              style={{ animationDelay: "40ms" }}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {user_info.main.availability}
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <FiMapPin className="text-[11px]" />
                {user_info.main.location}
              </span>
            </div>

            <div
              className="animate-fade-slide-up space-y-3"
              style={{ animationDelay: "120ms" }}
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-slate-50">
                {user_info.main.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
                {user_info.main.role}{" "}
                <span className="text-slate-400 dark:text-slate-500 font-normal">
                  · Cloud-Native &amp; Full-Stack
                </span>
              </p>
            </div>

            <p
              className="animate-fade-slide-up text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl"
              style={{ animationDelay: "200ms" }}
            >
              {user_info.main.description}
            </p>

            <div
              className="animate-fade-slide-up flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#projects"
                className="btn-solid group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium"
              >
                <span>Explore work</span>
                <FiArrowRight className="text-sm group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="btn-outline inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium"
              >
                <FiMail className="text-sm text-blue-600 dark:text-blue-400" />
                <span>Get in touch</span>
              </a>

              <div className="flex items-center gap-1.5 sm:pl-2">
                <a
                  href={user_info.main.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg btn-outline text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <FiGithub className="text-base" />
                </a>
                <a
                  href={user_info.main.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg btn-outline text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <FiLinkedin className="text-base" />
                </a>
                <a
                  href={user_info.main.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg btn-outline text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400"
                  aria-label="LeetCode Profile"
                  title="LeetCode"
                >
                  <FiCode className="text-base" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Microservices & Product E2E Stack */}
          <div
            className="lg:col-span-5 relative animate-fade-slide-up"
            style={{ animationDelay: "180ms" }}
          >
            <div className="relative flex flex-col items-center">
              {/* Floating tier label - top right */}
              <div
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg pro-card shadow-sm absolute top-1 right-0 z-20 animate-float-slow"
                style={{ animationDelay: "0s" }}
              >
                <span className={`w-2 h-2 rounded-full ${activeMode.dotColor}`} />
                <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  {activeMode.topBadge}
                </span>
              </div>

              {/* Floating tier label - bottom left */}
              <div
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg pro-card shadow-sm absolute bottom-10 -left-2 z-20 animate-float-slow"
                style={{ animationDelay: "-3s" }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  {activeMode.bottomBadge}
                </span>
              </div>

              <ThreeHeroArchitecture theme={theme} flowMode={flowMode} />

              {/* Interactive Flow Mode Switcher */}
              <div className="flex flex-wrap items-center justify-center gap-2 -mt-2">
                <div className="inline-flex items-center p-1 rounded-lg bg-white/90 dark:bg-[#121722] border border-slate-200 dark:border-slate-800 shadow-sm">
                  {FLOW_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFlowMode(mode.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-medium transition-colors ${
                        flowMode === mode.id
                          ? "bg-slate-900 dark:bg-slate-800 text-white shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                  <FiMove className="text-xs" />
                  <span>Orbit</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip with count-up animation */}
        <Reveal delay={160}>
          <div className="mt-12 md:mt-16 pro-card rounded-2xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-slate-800/80">
            {user_info.stats.map((stat, idx) => (
              <div
                key={idx}
                className={`p-5 sm:p-6 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors ${
                  idx % 2 === 1 ? "border-l lg:border-l-0 border-slate-200/80 dark:border-slate-800/80" : ""
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  <AnimatedStatValue value={stat.value} />
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  {stat.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
