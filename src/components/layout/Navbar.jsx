import { useState, useEffect } from "react";
import user_info from "../../data/user_info.js";
import ToggleTheme from "../ui/ToggleTheme.jsx";
import { HiMenu, HiX } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";

const NAV_LINKS = [
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Work", href: "#projects", id: "projects" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Recognition", href: "#achievements", id: "achievements" },
  { name: "Contact", href: "#contact", id: "contact" },
];

function Navbar({ switchTheme, theme }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      const scrollPos = y + 140;
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        scrolled
          ? "bg-[#f1f5f9]/85 dark:bg-[#0b0e14]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 py-3"
          : "bg-transparent py-4 md:py-5"
      }`}
    >
      {/* Top Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 transition-[width] duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2.5 group min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 text-slate-50 dark:text-slate-950 font-mono text-xs font-semibold tracking-tight group-hover:bg-blue-600 dark:group-hover:bg-blue-500 dark:group-hover:text-white group-hover:scale-105 transition-all duration-200">
            JL
          </span>
          <div className="flex items-baseline gap-2 truncate">
            <span className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 tracking-tight">
              {user_info.main.name}
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              / SDE I
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? "text-slate-950 dark:text-white bg-white/90 dark:bg-slate-800/80 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-800/40"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <ToggleTheme switchTheme={switchTheme} theme={theme} />
          <a
            href={user_info.main.resume}
            target="_blank"
            rel="noreferrer"
            className="btn-solid group inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium rounded-lg"
          >
            <span>Resume</span>
            <FiArrowUpRight className="text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ToggleTheme switchTheme={switchTheme} theme={theme} />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg btn-outline text-slate-700 dark:text-slate-300"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden animate-fade-slide-up bg-[#f1f5f9]/95 dark:bg-[#0b0e14]/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-1 mt-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/50"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href={user_info.main.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-solid flex items-center justify-center gap-1.5 w-full py-2.5 text-sm font-medium rounded-lg"
            >
              <span>Resume</span>
              <FiArrowUpRight className="text-sm" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
