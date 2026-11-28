import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal wrapper using IntersectionObserver.
 * Animates once on entry with GPU-composited opacity and transform.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  immediate = false,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const hiddenTransform =
    direction === "up"
      ? "translate-y-4 opacity-0"
      : direction === "down"
      ? "-translate-y-4 opacity-0"
      : direction === "scale"
      ? "scale-[0.97] opacity-0"
      : "opacity-0";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-[opacity,transform] duration-700 will-change-[opacity,transform] ${
        visible ? "translate-y-0 scale-100 opacity-100" : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Smoothly counts up numeric strings (e.g. "250+", "1554", "35%", "1st Rank")
 * when scrolled into view.
 */
export function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const match = String(value).match(/^(\d+)(.*)$/);
    if (!match) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return undefined;

    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const node = ref.current;
    if (!node) return undefined;

    let rafId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          observer.unobserve(node);

          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            setDisplay(`${current}${suffix}`);
            if (progress < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              setDisplay(value);
            }
          };

          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

export default Reveal;
