import React, { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return false; // Default Light
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-yellow-400 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm"
      title={isDark ? "Light Mode" : "Dark Mode"}
    >
      {isDark ? <FaSun size={17} /> : <FaMoon size={16} />}
    </button>
  );
};

export default ThemeToggle;