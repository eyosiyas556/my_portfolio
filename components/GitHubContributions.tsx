'use client';

import { useState, useRef, useEffect } from 'react';
import { Manrope } from 'next/font/google';
import { FaGithub } from 'react-icons/fa';

const manrope = Manrope({ subsets: ['latin'] });
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import type { ContributionDay, GitHubContributionsData } from '@/lib/github';

interface GitHubContributionsProps {
  data: GitHubContributionsData;
}

const MONO_LEVELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#EEF2F7] dark:bg-[#1C2538]',
  1: 'bg-[#C7D6FE] dark:bg-[#1E3061]',
  2: 'bg-[#8FA8FD] dark:bg-[#254194]',
  3: 'bg-[#5B7CFA] dark:bg-[#3B63EB]',
  4: 'bg-[#2B54E8] dark:bg-[#7C96FF]',
};

const WEEKDAY_ROWS: Record<number, string> = {
  1: 'Mon',
  3: 'Wed',
  5: 'Fri',
};

export default function GitHubContributions({ data: initialData }: GitHubContributionsProps) {
  const [data, setData] = useState<GitHubContributionsData>(initialData);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(initialData.defaultDay);
  const [refreshing, setRefreshing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Start horizontally scrolled to the most recent month on smaller screens
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const rafId = requestAnimationFrame(() => {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth;
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [data.weeks]);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const res = await fetch('/api/github', { cache: 'no-store' });
      if (res.ok) {
        const fresh: GitHubContributionsData = await res.json();
        setData(fresh);
        setActiveDay(fresh.defaultDay);
      }
    } catch {
      // Keep existing data if refresh request fails
    } finally {
      setRefreshing(false);
    }
  };

  const monthByCol = new Map<number, string>();
  for (const m of data.monthLabels) {
    monthByCol.set(m.colIndex, m.label);
  }

  const displayDay = activeDay ?? data.defaultDay;

  return (
    <section id="github-contributions" className="scroll-mt-12 space-y-4">
      {/* Top Section Header */}
      <div className="flex items-baseline justify-between gap-4 px-0.5">
        <div>
          <h2 className={`${manrope.className} text-xl sm:text-2xl font-extrabold tracking-tight text-[#16233B] dark:text-[#f4f6fb]`}>
            Continuous <span className="text-[#2B54E8] dark:text-[#7C96FF]">activity</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
            @{data.username} on GitHub
          </p>
        </div>
        <span className="text-xs font-mono text-[var(--text-muted)]">
          {data.isFallback ? '—' : `${data.totalContributions.toLocaleString()} contributions`}
        </span>
      </div>

      {/* Main Activity Card */}
      <div className="rounded-2xl bg-white dark:bg-[var(--bg-card)] border border-[var(--border)] shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-6 transition-colors duration-300">

        {/* Card Top Bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text)]">
              <FaGithub className="w-4 h-4" />
            </div>

            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--text)] hover:opacity-75 transition-opacity"
            >
              <span>@{data.username}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </a>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B54E8] dark:bg-[#7C96FF] animate-pulse" />
              Live
            </span>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            aria-label="Refresh GitHub activity"
            title="Refresh GitHub activity"
            className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 transition-all cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* 4-Column Live Stats */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x divide-[var(--border)] pb-5 border-b border-[var(--border)] transition-opacity duration-200 ${refreshing ? 'opacity-55 animate-pulse' : ''}`}>
          <div className="sm:pr-5">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {data.isFallback ? '—' : data.totalContributions.toLocaleString()}
            </div>
            <p className="text-xs font-medium text-[#2B54E8] dark:text-[#7C96FF] mt-1">Contributions</p>
          </div>

          <div className="sm:px-5">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {data.isFallback ? '—' : data.currentStreak}
              <span className="text-base sm:text-lg font-normal text-[var(--text-muted)] ml-0.5">d</span>
            </div>
            <p className="text-xs font-medium text-[#2B54E8] dark:text-[#7C96FF] mt-1">Current streak</p>
          </div>

          <div className="sm:px-5">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {data.isFallback ? '—' : data.longestStreak}
              <span className="text-base sm:text-lg font-normal text-[var(--text-muted)] ml-0.5">d</span>
            </div>
            <p className="text-xs font-medium text-[#2B54E8] dark:text-[#7C96FF] mt-1">Longest streak</p>
          </div>

          <div className="sm:pl-5">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {data.isFallback ? '—' : data.activeDays}
              <span className="text-base sm:text-lg font-normal text-[var(--text-muted)] ml-0.5">d</span>
            </div>
            <p className="text-xs font-medium text-[#2B54E8] dark:text-[#7C96FF] mt-1">Days with commits</p>
          </div>
        </div>

        {/* Full-Year Monochrome Heatmap */}
        <div className={`space-y-3 transition-opacity duration-200 ${refreshing ? 'opacity-55 animate-pulse' : ''}`}>
          <div ref={scrollRef} className="overflow-x-auto pb-1">
            <div className="min-w-[720px] flex gap-2 items-start">
              {/* Weekday Labels Column */}
              <div className="pt-5 flex flex-col gap-[3px] text-[10px] text-[var(--text-faint)] select-none shrink-0 w-7">
                {Array.from({ length: 7 }, (_, rowIdx) => (
                  <div key={rowIdx} className="h-[11px] sm:h-[13px] flex items-center leading-none">
                    {WEEKDAY_ROWS[rowIdx] ?? ''}
                  </div>
                ))}
              </div>

              {/* Calendar Grid Columns */}
              <div
                className="flex-1 grid gap-[3px]"
                style={{ gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
              >
                {data.weeks.map((week, colIdx) => {
                  const monthLabel = monthByCol.get(colIdx);
                  return (
                    <div key={colIdx} className="flex flex-col gap-[3px]">
                      <div className="h-4 text-[10px] text-[var(--text-faint)] leading-none whitespace-nowrap overflow-visible">
                        {monthLabel ?? ''}
                      </div>

                      {Array.from({ length: 7 }, (_, rowIdx) => {
                        const day = week[rowIdx];
                        if (!day) {
                          return <div key={rowIdx} className="aspect-square rounded-[3px] bg-transparent" />;
                        }
                        const isSelected = displayDay?.date === day.date && day.date !== '';
                        return (
                          <button
                            key={rowIdx}
                            type="button"
                            onMouseEnter={() => setActiveDay(day)}
                            onClick={() => setActiveDay(day)}
                            aria-label={`${day.count} contributions on ${day.formattedDate}`}
                            className={`aspect-square w-full rounded-[3px] transition-all duration-150 cursor-pointer ${MONO_LEVELS[day.level]} ${isSelected
                              ? 'ring-[1.5px] ring-[#2B54E8] dark:ring-[#7C96FF] ring-offset-1 ring-offset-[var(--bg-card)] scale-110 z-10'
                              : 'hover:ring-1 hover:ring-[#5B7CFA]'
                              }`}
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bar: Selected Day Details + Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <div className="text-[var(--text-muted)]">
              {displayDay && displayDay.date ? (
                <>
                  <span className="font-bold text-[var(--text)]">
                    {displayDay.count} {displayDay.count === 1 ? 'contribution' : 'contributions'}
                  </span>
                  <span className="mx-1.5">·</span>
                  <span>{displayDay.formattedDate}</span>
                </>
              ) : (
                <span>No contribution activity recorded</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-faint)]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  className={`w-3 h-3 rounded-[3px] inline-block ${MONO_LEVELS[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

