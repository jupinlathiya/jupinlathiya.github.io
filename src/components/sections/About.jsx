import { FiCpu, FiServer, FiZap } from "react-icons/fi";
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
      icon: <FiCpu className="text-violet-400 text-xl" />,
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
    <section id="about" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4 md:space-y-6">
            <p className="section-kicker">About</p>

            <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Driven by Clean Code & Distributed System Performance
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              I am a Software Development Engineer with 3.5+ years of experience and a strong foundation in Computer Engineering from G H Patel College of Engineering and Technology (8.54 CGPA). My experience spans developing cloud ERP systems at <strong className="font-medium text-slate-900 dark:text-white">Ankpal Technologies</strong>, building cloud-native microservices at <strong className="font-medium text-slate-900 dark:text-white">Equality Healthcare</strong>, engineering scalable MERN applications at <strong className="font-medium text-slate-900 dark:text-white">Prestious IT Solutions</strong>, and frontend development at <strong className="font-medium text-slate-900 dark:text-white">Simform Solution</strong>.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether architecting multi-tenant database schemas in PostgreSQL, building event-driven microservices with BullMQ & Redis, or integrating AI-driven interfaces, I focus on delivering scalable, high-speed software solutions.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl surface-card"
              >
                <div className="p-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 w-fit mb-4">
                  {item.icon}
                </div>
                <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-white mb-1.5">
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
