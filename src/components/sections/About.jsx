import { useState } from "react";
import user_info from "../../data/user_info.js";
import { FiCpu, FiServer, FiZap, FiTerminal, FiLayers, FiDatabase } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import Reveal from "../ui/Reveal.jsx";
import { handleSpotlightMove } from "../../utils/spotlight.js";

function About() {
  const [activeTab, setActiveTab] = useState("overview");

  const highlights = [
    {
      icon: <FiServer className="text-blue-600 dark:text-blue-400 text-lg" />,
      title: "Cloud-Native Microservices",
      desc: "Event-driven microservices architecture, BullMQ message brokers, and decoupled services built for scale.",
    },
    {
      icon: <FiZap className="text-amber-600 dark:text-amber-400 text-lg" />,
      title: "Latency Optimization",
      desc: "35% API latency reduction achieved through query tuning, indexing, and Redis caching layers.",
    },
    {
      icon: <FiCpu className="text-indigo-600 dark:text-indigo-400 text-lg" />,
      title: "AI & Telemetry Systems",
      desc: "Real-time WebSockets (Socket.io) telemetry monitoring and AI conversational test generation interfaces.",
    },
    {
      icon: <FaGraduationCap className="text-emerald-600 dark:text-emerald-400 text-lg" />,
      title: "Academic & DSA Excellence",
      desc: "8.54 CGPA in Computer Engineering (GCET GTU), 250+ LeetCode problems, and 1554 CodeChef rating.",
    },
  ];

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture" },
    { id: "stack", label: "Core Stack" },
  ];

  const coreSkills = [
    { name: "TypeScript & Node.js", level: 92 },
    { name: "React.js & Vue.js", level: 92 },
    { name: "NestJS & Microservices", level: 88 },
    { name: "PostgreSQL & Redis", level: 90 },
  ];

  return (
    <section id="about" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="section-label">01 / About</p>

            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight leading-tight">
              Driven by Clean Code &amp; Distributed System Performance
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I am a Software Development Engineer with 3.5+ years of experience and a strong foundation in Computer Engineering from G H Patel College of Engineering and Technology (8.54 CGPA). My experience spans developing cloud ERP systems at{" "}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Ankpal Technologies
                </strong>
                , building cloud-native microservices at{" "}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Equality Healthcare
                </strong>
                , engineering scalable MERN applications at{" "}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Prestious IT Solutions
                </strong>
                , and frontend development at{" "}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Simform Solution
                </strong>
                .
              </p>

              <p>
                Whether architecting multi-tenant database schemas in PostgreSQL, building event-driven microservices with BullMQ &amp; Redis, or integrating AI-driven interfaces, I focus on delivering scalable, maintainable software solutions.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div
                  onMouseMove={handleSpotlightMove}
                  className="group h-full p-5 rounded-xl pro-card pro-card-interactive spotlight-card"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interactive Engineering Spec Card */}
        <Reveal delay={120}>
          <div className="pro-card rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0e131e]">
              <div className="flex items-center gap-2">
                <FiTerminal className="text-xs text-blue-600 dark:text-blue-400" />
                <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
                  engineer.profile.ts
                </span>
              </div>

              <div className="flex items-center gap-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-1 text-xs font-medium border-b-2 transition-all duration-200 ${
                      activeTab === tab.id
                        ? "border-blue-600 dark:border-blue-400 text-slate-950 dark:text-white"
                        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === "overview" && (
                <div key="overview" className="animate-fade-slide-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      current_role
                    </div>
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      SDE I · Ankpal Technologies
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      specialization
                    </div>
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      Microservices &amp; Cloud ERP
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      key_impact
                    </div>
                    <div className="font-medium text-blue-600 dark:text-blue-400">
                      35% API Latency Reduction
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      resume
                    </div>
                    <a
                      href={user_info.main.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View Full CV →
                    </a>
                  </div>
                </div>
              )}

              {activeTab === "architecture" && (
                <div key="architecture" className="animate-fade-slide-up grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                      <FiLayers className="text-blue-600 dark:text-blue-400" />
                      <span>Client &amp; Real-Time Layer</span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      React.js · Vue.js · Next.js · Socket.io · Tailwind
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                      <FiTerminal className="text-blue-600 dark:text-blue-400" />
                      <span>Service &amp; Event Layer</span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      NestJS · Node.js · TypeScript · Event-Driven · BullMQ
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                      <FiDatabase className="text-blue-600 dark:text-blue-400" />
                      <span>Persistence &amp; Infra</span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      PostgreSQL · Redis · MongoDB · MySQL · Docker
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "stack" && (
                <div key="stack" className="animate-fade-slide-up grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {coreSkills.map((skill, sIdx) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 animate-bar-grow"
                          style={{
                            width: `${skill.level}%`,
                            animationDelay: `${sIdx * 80}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
