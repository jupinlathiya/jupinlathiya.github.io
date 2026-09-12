import user_info from "../../data/user_info.js";
import { FiCpu, FiServer, FiDatabase, FiZap } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

function About() {
  const highlights = [
    {
      icon: <FiServer className="text-cyan-500 text-xl" />,
      title: "Cloud-Native Microservices",
      desc: "Event-driven microservices architecture, BullMQ message brokers, and decoupled services built for scale."
    },
    {
      icon: <FiZap className="text-amber-400 text-xl" />,
      title: "Latency Optimization",
      desc: "35% API latency reduction achieved through query tuning, indexing, and Redis caching layers."
    },
    {
      icon: <FiCpu className="text-indigo-400 text-xl" />,
      title: "AI & Telemetry Systems",
      desc: "Real-time WebSockets (Socket.io) telemetry monitoring and AI conversational test generation interfaces."
    },
    {
      icon: <FaGraduationCap className="text-emerald-400 text-xl" />,
      title: "Academic & DSA Excellence",
      desc: "8.54 CGPA in Computer Engineering (GCET GTU), 250+ LeetCode problems, and 1554 CodeChef rating."
    }
  ];

  return (
    <section id="about" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
              <span>// ABOUT JUPIN LATHIYA</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Driven by Clean Code & Distributed System Performance
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              I am a Software Development Engineer with 3.5+ years of experience and a strong foundation in Computer Engineering from G H Patel College of Engineering and Technology (8.54 CGPA). My experience spans developing cloud ERP systems at <strong className="text-slate-900 dark:text-white">Ankpal Technologies</strong>, building cloud-native microservices at <strong className="text-slate-900 dark:text-white">Equality Healthcare</strong>, engineering scalable MERN applications at <strong className="text-slate-900 dark:text-white">Prestious IT Solutions</strong>, and frontend development at <strong className="text-slate-900 dark:text-white">Simform Solution</strong>.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Whether architecting multi-tenant database schemas in PostgreSQL, building event-driven microservices with BullMQ & Redis, or integrating AI-driven interfaces, I focus on delivering scalable, high-speed software solutions.
            </p>
          </div>

          {/* Right Highlight Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl glass-panel hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 w-fit mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
