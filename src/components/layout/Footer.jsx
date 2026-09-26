import user_info from "../../data/user_info.js";
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative z-10 border-t border-white/40 dark:border-white/10 pt-8 md:pt-12 mt-4 md:mt-8 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 pb-6 md:pb-8 border-b border-white/40 dark:border-white/10 text-center md:text-left">
          <div>
            <h3 className="font-display font-semibold text-slate-900 dark:text-white tracking-tight">
              Jupin Lathiya
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Software Development Engineer (SDE I)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={user_info.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-full btn-ghost flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <FaGithub className="text-base" />
            </a>
            <a
              href={user_info.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-full btn-ghost flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <FaLinkedin className="text-base" />
            </a>
            <a
              href={user_info.socials.email}
              aria-label="Send Email"
              className="w-10 h-10 rounded-full btn-ghost flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <FaEnvelope className="text-base" />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>{user_info.footer}</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full btn-ghost hover:text-cyan-400 transition-colors"
          >
            <span>Back to top</span>
            <FaArrowUp className="text-xs" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
