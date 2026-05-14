import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") !== "light"
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="
        relative w-14 h-8
        rounded-full
        bg-gradient-to-r from-indigo-500/20 to-cyan-500/20
        border border-white/10
        backdrop-blur-md
        flex items-center
        transition-all duration-300
        hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]
      "
    >
      {/* Toggle Knob */}
      <div
        className={`
          absolute top-1 left-1
          w-6 h-6
          rounded-full
          bg-white dark:bg-indigo-400
          flex items-center justify-center
          text-black dark:text-white
          shadow-md
          transition-all duration-300
          ${dark ? "translate-x-6" : ""}
        `}
      >
        {dark ? <Moon size={14} /> : <Sun size={14} />}
      </div>
    </button>
  );
}
