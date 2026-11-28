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
  "Microservices",
  "Event-Driven",
  "MongoDB",
];

function TechMarquee() {
  return (
    <div className="relative overflow-hidden py-4 border-y border-zinc-200/70 dark:border-zinc-800/70 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex items-center gap-8 px-4"
          >
            {STACK_ITEMS.map((item) => (
              <div key={`${dupIdx}-${item}`} className="flex items-center gap-3 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/70" />
                <span className="font-mono text-xs font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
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
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#fafafa] dark:from-[#09090b] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#fafafa] dark:from-[#09090b] to-transparent"
      />
    </div>
  );
}

export default TechMarquee;
