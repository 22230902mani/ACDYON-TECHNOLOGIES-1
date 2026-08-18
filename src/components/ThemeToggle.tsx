import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
      aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
      className={`relative inline-flex items-center justify-center p-2 rounded-lg text-[#475569] dark:text-[#A7AAA8] hover:text-[#0F172A] dark:hover:text-[#F5F3EE] hover:bg-[#F1F5F9] dark:hover:bg-[#181D22] border border-[#E2E8F0] dark:border-[#2A3036] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {theme === 'dark' ? (
          <Sun className="w-4 h-4 text-[#F97316] transition-transform duration-200 rotate-0 scale-100" />
        ) : (
          <Moon className="w-4 h-4 text-[#0F172A] transition-transform duration-200 rotate-0 scale-100" />
        )}
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};
