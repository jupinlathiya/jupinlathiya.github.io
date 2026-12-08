const STACK_ITEMS = [
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "BullMQ",
  "React.js",
  "Vue.js",
  "Next.js",
  "Docker",
  "Socket.io",
  "LLM APIs",
  "RAG",
  "Microservices",
  "Event-Driven",
  "MongoDB",
];

function TechMarquee() {
  return (
    <div className="relative overflow-hidden py-4 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#121722]/55 backdrop-blur-sm">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex items-center gap-8 px-4"
          >
            {STACK_ITEMS.map((item) => (
              <div key={`${dupIdx}-${item}`} className="flex items-center gap-3 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80" />
                <span className="font-mono text-xs font-medium tracking-wide text-slate-600 dark:text-slate-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Left/Right edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#f1f5f9] dark:from-[#0b0e14] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#f1f5f9] dark:from-[#0b0e14] to-transparent"
      />
    </div>
  );
}

export default TechMarquee;
