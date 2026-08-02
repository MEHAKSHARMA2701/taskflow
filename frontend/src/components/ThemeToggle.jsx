import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={`relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition ${className}`}
    >
      <span className="text-lg transition-transform duration-300" style={{ transform: theme === "dark" ? "rotate(0deg)" : "rotate(180deg)" }}>
        {theme === "dark" ? "☀️" : "🌙"}
      </span>
    </button>
  );
}