'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface TestimonialItemProps {
  author: string;
  role: string;
  quote: string;
  avatar?: string | null;
}

/** Recommendation card: collapsed behind a dropdown on mobile, original open quote card on desktop. */
export default function TestimonialItem({
  author,
  role,
  quote,
  avatar,
}: TestimonialItemProps) {
  const [expanded, setExpanded] = useState(false);

  const authorBlock = (
    <div className="flex items-center gap-3.5 min-w-0">
      {avatar ? (
        <img
          src={avatar}
          alt={author}
          className="w-11 h-11 rounded-xl object-cover border border-[#222222]/30 dark:border-[#f4f4f5]/30 shadow-md shrink-0"
        />
      ) : (
        <div className="w-11 h-11 rounded-xl bg-[#222222] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] flex items-center justify-center font-bold text-sm shadow-md shrink-0">
          {author.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="text-sm font-bold text-[var(--text)] truncate">{author}</h3>
        <p className="text-xs text-[#222222] dark:text-[#f4f4f5] font-medium truncate">{role}</p>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl p-5 sm:p-6 md:p-8 transition-all duration-300 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 shadow-md relative overflow-hidden group">
      {/* Mobile collapsible layout */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="w-full flex items-center justify-between gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]/30 dark:focus-visible:ring-[#f4f4f5]/30 rounded-xl"
        >
          {authorBlock}
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] group-hover:text-[var(--text)] group-hover:border-[#222222]/30 dark:group-hover:border-[#f4f4f5]/30 transition-all duration-200 shrink-0"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </span>
        </button>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden relative">
            <div
              aria-hidden="true"
              className="absolute -top-1 right-1 text-5xl font-serif text-[#222222]/10 dark:text-[#f4f4f5]/10 select-none pointer-events-none"
            >
              &ldquo;
            </div>
            <p className="pt-4 mt-4 border-t border-[var(--border)]/70 text-sm leading-relaxed text-[var(--text)] italic relative z-10 pr-6">
              &ldquo;{quote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Desktop original open layout (no dropdown) */}
      <div className="hidden md:flex flex-col justify-between h-full">
        <div
          aria-hidden="true"
          className="absolute top-4 right-6 text-6xl font-serif text-[#222222]/10 dark:text-[#f4f4f5]/10 select-none pointer-events-none"
        >
          &ldquo;
        </div>
        <p className="text-base leading-relaxed text-[var(--text)] italic relative z-10 mb-6">
          &ldquo;{quote}&rdquo;
        </p>
        <div className="pt-4 border-t border-[var(--border)]">{authorBlock}</div>
      </div>
    </div>
  );
}
