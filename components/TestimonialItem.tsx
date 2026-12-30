'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface TestimonialItemProps {
  author: string;
  role: string;
  quote: string;
  avatar?: string | null;
}

/** Recommendation card: soft cool surface, open quote on desktop, collapsible on mobile. */
export default function TestimonialItem({
  author,
  role,
  quote,
  avatar,
}: TestimonialItemProps) {
  const [expanded, setExpanded] = useState(false);

  const authorBlock = (
    <div className="flex items-center gap-3 min-w-0">
      {avatar ? (
        <img
          src={avatar}
          alt={author}
          className="w-10 h-10 rounded-full object-cover border border-[var(--border)] shrink-0"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-[#2B54E8] text-white flex items-center justify-center font-bold text-sm shrink-0">
          {author.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="text-sm font-bold text-[#16233B] dark:text-[#f4f6fb] truncate">{author}</h3>
        <p className="text-xs text-[var(--text-muted)] truncate">{role}</p>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl p-5 sm:p-6 md:p-7 transition-colors duration-200 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#2B54E8]/35 dark:hover:border-[#5B7CFA]/40 relative overflow-hidden group">
      {/* Mobile collapsible layout */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="w-full flex items-center justify-between gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B54E8]/30 rounded-xl"
        >
          {authorBlock}
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-6 h-6 text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors duration-200 shrink-0"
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
          <div className="overflow-hidden">
            <p className="pt-4 mt-4 border-t border-[var(--border)] text-sm leading-relaxed text-[var(--text-muted)] italic">
              &ldquo;{quote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Desktop clean open layout */}
      <div className="hidden md:flex flex-col justify-between h-full">
        <p className="text-sm leading-relaxed text-[var(--text-muted)] italic mb-5">
          &ldquo;{quote}&rdquo;
        </p>
        <div>{authorBlock}</div>
      </div>
    </div>
  );
}
