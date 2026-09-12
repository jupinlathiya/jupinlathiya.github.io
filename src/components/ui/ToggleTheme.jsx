import { FiSun, FiMoon } from "react-icons/fi";

function ToggleTheme({ switchTheme, theme }) {
  return (
    <button
      onClick={switchTheme}
      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200 shadow-sm"
      aria-label="Toggle Dark/Light Mode"
    >
      {theme === "dark" ? (
        <FiSun className="text-lg text-amber-400 animate-in spin-in-90 duration-300" />
      ) : (
        <FiMoon className="text-lg text-slate-700 animate-in spin-in-90 duration-300" />
      )}
    </button>
  );
}

export default ToggleTheme;
