'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ExperienceItemProps {
  role: string;
  company: string;
  period: string;
  type: string;
  description?: string | null;
}

/** Timeline entry that keeps its description collapsed behind a dropdown toggle button. */
export default function ExperienceItem({
  role,
  company,
  period,
  type,
  description,
}: ExperienceItemProps) {
  const [expanded, setExpanded] = useState(false);
  const hasDescription = Boolean(description && description.trim().length > 0);

  return (
    <div className="relative pl-6 sm:pl-8 group">
      {/* Timeline Node Dot */}
      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-[#222222] dark:border-[#f4f4f5] bg-[var(--bg)] group-hover:scale-125 transition duration-300 shadow-md" />

      <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--border)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 shadow-md transition-all duration-300">
        {hasDescription ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222]/30 dark:focus-visible:ring-[#f4f4f5]/30 rounded-lg"
          >
            <h3 className="text-base sm:text-lg font-bold text-[var(--text)] mb-2">
              {role} <span className="text-[#222222] dark:text-[#f4f4f5] font-medium">@ {company}</span>
            </h3>

            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
                <span className="uppercase tracking-wider text-[11px]">
                  {type}
                </span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className="font-semibold text-[#222222] dark:text-[#f4f4f5]">
                  {period}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] group-hover:text-[var(--text)] group-hover:border-[#222222]/30 dark:group-hover:border-[#f4f4f5]/30 transition-all duration-200 shrink-0"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </span>
            </div>
          </button>
        ) : (
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[var(--text)] mb-2">
              {role} <span className="text-[#222222] dark:text-[#f4f4f5] font-medium">@ {company}</span>
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
              <span className="uppercase tracking-wider text-[11px]">
                {type}
              </span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="font-semibold text-[#222222] dark:text-[#f4f4f5]">
                {period}
              </span>
            </div>
          </div>
        )}

        {hasDescription && (
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <p className="pt-3 mt-3 border-t border-[var(--border)]/70 text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                {description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
