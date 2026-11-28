import { FiSun, FiMoon } from "react-icons/fi";

function ToggleTheme({ switchTheme, theme }) {
  return (
    <button
      onClick={switchTheme}
      className="p-2 rounded-lg btn-outline text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
      aria-label="Toggle Dark/Light Mode"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <FiSun className="text-base text-amber-400" />
      ) : (
        <FiMoon className="text-base text-slate-700" />
      )}
    </button>
  );
}

export default ToggleTheme;
