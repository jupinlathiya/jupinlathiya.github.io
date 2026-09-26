import { useState, useEffect } from "react";
import user_info from "../../data/user_info.js";
import ToggleTheme from "../ui/ToggleTheme.jsx";
import { HiMenu, HiX } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";

function Navbar({ switchTheme, theme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Work", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        scrolled
          ? "bg-white/70 dark:bg-[#05060d]/70 backdrop-blur-xl border-b border-white/40 dark:border-white/10 py-2.5 md:py-3 shadow-lg shadow-cyan-500/5"
          : "bg-transparent py-3 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 md:gap-3 group min-w-0">
          <span className="flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-white text-[10px] md:text-xs font-bold tracking-wide shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
            JL
          </span>
          <span className="font-display font-semibold text-sm md:text-[15px] text-slate-900 dark:text-white tracking-tight truncate">
            Jupin Lathiya
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/10 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ToggleTheme switchTheme={switchTheme} theme={theme} />
          <a
            href={user_info.main.resume}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold rounded-full"
          >
            <FiDownload className="text-sm" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ToggleTheme switchTheme={switchTheme} theme={theme} />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl btn-ghost text-slate-700 dark:text-slate-300"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/90 dark:bg-[#05060d]/90 backdrop-blur-xl border-b border-white/40 dark:border-white/10 px-4 pt-2 pb-4 space-y-0.5 mt-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-cyan-500/10"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={user_info.main.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold rounded-full"
            >
              <FiDownload className="text-sm" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
