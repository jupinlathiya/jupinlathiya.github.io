import { FiSun, FiMoon } from "react-icons/fi";

function ToggleTheme({ switchTheme, theme }) {
  return (
    <button
      onClick={switchTheme}
      className="p-2.5 rounded-full btn-ghost text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
      aria-label="Toggle Dark/Light Mode"
    >
      {theme === "dark" ? (
        <FiSun className="text-base text-amber-300" />
      ) : (
        <FiMoon className="text-base" />
      )}
    </button>
  );
}

export default ToggleTheme;
