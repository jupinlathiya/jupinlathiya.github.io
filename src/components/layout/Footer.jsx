import user_info from "../../data/user_info.js";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { SiCodechef } from "react-icons/si";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Work", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const socialItems = [
    { label: "GitHub", href: user_info.socials.github, icon: <FiGithub className="text-base" />, external: true },
    { label: "LinkedIn", href: user_info.socials.linkedin, icon: <FiLinkedin className="text-base" />, external: true },
    { label: "LeetCode", href: user_info.socials.leetcode, icon: <FiCode className="text-base" />, external: true },
    { label: "CodeChef", href: user_info.socials.codechef, icon: <SiCodechef className="text-base" />, external: true },
    { label: "Email", href: user_info.socials.email, icon: <FiMail className="text-base" />, external: false },
  ];

  return (
    <footer className="relative z-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#f1f5f9]/90 dark:bg-[#0b0e14]/90 backdrop-blur-sm pt-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 dark:bg-slate-100 text-slate-50 dark:text-slate-950 font-mono text-[11px] font-semibold">
                JL
              </span>
              <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 tracking-tight">
                {user_info.main.name}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {user_info.main.role} · {user_info.main.location}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-label={item.label}
                title={item.label}
                className="w-9 h-9 rounded-lg btn-outline flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-mono text-[11px]">{user_info.footer}</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-outline text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            <span>Back to top</span>
            <FiArrowUp className="text-xs" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
