'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

interface ThemeToggleProps {
  variant?: 'default' | 'dock';
}

export default function ThemeToggle({ variant = 'default' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className={variant === 'dock' ? 'w-9 h-9 sm:w-11 sm:h-11' : 'w-9 h-9'} />;

  const isDark = theme === 'dark';
  const buttonClass =
    variant === 'dock'
      ? 'w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center transition-colors duration-200 active:scale-95 group text-[var(--text-muted)] hover:text-[#111111] hover:bg-[#222222]/[0.04] dark:hover:text-[#f4f4f5] dark:hover:bg-[#f4f4f5]/[0.07] cursor-pointer'
      : `p-2 rounded-xl border transition-all duration-300 group
        bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-muted)]
        hover:border-[#222222]/40 hover:text-[#222222] hover:bg-[#222222]/5
        dark:hover:border-[#f4f4f5]/40 dark:hover:text-[#f4f4f5] dark:hover:bg-[#f4f4f5]/10
        dark:hover:shadow-[0_0_15px_rgba(244,244,245,0.15)]`;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
      className={buttonClass}
    >
      {isDark ? (
        <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5"/>
          <path strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      ) : (
        <svg className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
        </svg>
      )}
    </button>
  );
}
