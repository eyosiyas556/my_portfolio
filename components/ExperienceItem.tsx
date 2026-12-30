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

/** Experience card: soft cool surface, 2-column date/details on desktop, collapsible on mobile. */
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
    <div className="group">
      <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#2B54E8]/35 dark:hover:border-[#5B7CFA]/40 transition-colors duration-200">
        {/* ── Mobile collapsible layout ── */}
        <div className="md:hidden">
          {hasDescription ? (
            <>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B54E8]/30 rounded-lg"
              >
                <h3 className="text-base font-bold text-[#16233B] dark:text-[#f4f6fb] mb-1.5">
                  {role}
                </h3>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-semibold text-[#2B54E8] dark:text-[#7C96FF]">
                      {period}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-faint)]">·</span>
                    <span className="text-[var(--text-muted)]">{company}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-6 h-6 text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors duration-200 shrink-0"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                    />
                  </span>
                </div>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 mt-3 border-t border-[var(--border)] text-xs leading-relaxed text-[var(--text-muted)]">
                    {description}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div>
              <h3 className="text-base font-bold text-[#16233B] dark:text-[#f4f6fb] mb-1.5">
                {role}
              </h3>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-[#2B54E8] dark:text-[#7C96FF]">
                  {period}
                </span>
                <span aria-hidden="true" className="text-[var(--text-faint)]">·</span>
                <span className="text-[var(--text-muted)]">{company}</span>
              </div>
            </div>
          )}
        </div>

        {/* ── Desktop 2-column editorial layout (date left + details right) ── */}
        <div className="hidden md:grid md:grid-cols-[128px_minmax(0,1fr)] gap-6 items-start">
          <div className="pt-0.5">
            <span className="text-xs font-bold tracking-tight text-[#2B54E8] dark:text-[#7C96FF]">
              {period}
            </span>
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3 className="text-base font-bold text-[#16233B] dark:text-[#f4f6fb]">
                {role}
              </h3>
              <span className="text-[11px] font-medium text-[var(--text-faint)] uppercase tracking-wider">
                {type}
              </span>
            </div>
            <p className="text-xs font-medium text-[var(--text-muted)]">{company}</p>
            {hasDescription && (
              <p className="pt-1.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
