'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface ThemeSwitcherProps {
  className?: string;
}

export default function ThemeSwitcher({ className = '' }: ThemeSwitcherProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = !mounted || theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title={isDark ? 'Switch to Daylight IDE' : 'Switch to Terminal Dark'}
      className={`inline-flex items-center gap-1.5 border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-ternary-dark px-2.5 py-1.5 font-pixel text-[11px] text-gray-900 dark:text-gray-100 shadow-pixel-sm dark:shadow-pixel-dark-muted hover:border-coder-green-dark dark:hover:border-coder-green hover:text-coder-green-dark dark:hover:text-coder-green transition-all duration-150 ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-coder-amber" />
          <span className="hidden md:inline">LIGHT</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-gray-800" />
          <span className="hidden md:inline">DARK</span>
        </>
      )}
    </button>
  );
}
