import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-between bg-slate-200/60 dark:bg-slate-800/80 border border-slate-350/20 dark:border-white/5 w-14 h-7 rounded-full p-1 cursor-pointer transition-all duration-300 select-none outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-1 focus:ring-offset-background"
      aria-label="Toggle dark/light mode"
    >
      <Sun size={12} className="text-amber-500 font-bold ml-1 transition-opacity duration-300 dark:opacity-20" />
      <Moon size={11} className="text-indigo-400 font-bold mr-1 transition-opacity duration-300 opacity-20 dark:opacity-100" />
      
      {/* Sliding pill circle */}
      <span 
        className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white dark:bg-[#0B1220] rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.2)] flex items-center justify-center transition-transform duration-300 transform ${
          isDark ? 'translate-x-7' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon size={11} className="text-indigo-400 font-bold animate-pulse" />
        ) : (
          <Sun size={12} className="text-amber-500 font-bold" />
        )}
      </span>
    </button>
  );
}
