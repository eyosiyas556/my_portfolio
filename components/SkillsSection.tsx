'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Manrope } from 'next/font/google';
import { getTechBadge } from './SkillBadge';

const manrope = Manrope({ subsets: ['latin'] });

const CLOCKWISE_SLOTS: ReadonlyArray<{ col: number; row: number }> = [
  { col: 0, row: 0 },
  { col: 1, row: 0 },
  { col: 2, row: 0 },
  { col: 3, row: 0 },
  { col: 4, row: 0 },
  { col: 4, row: 1 },
  { col: 3, row: 1 },
  { col: 2, row: 1 },
  { col: 1, row: 1 },
  { col: 0, row: 1 },
];

const DEFAULT_CORE_SKILL_NAMES = new Set([
  'tailwind css',
  'javascript',
  'next.js',
  'react',
  'typescript',
  'express.js',
  'node.js',
  'postgresql',
  'prisma orm',
  'git & github',
]);

export interface SkillItem {
  id?: number | string;
  name: string;
  category: string;
  proficiency_level?: number;
}

interface SkillsSectionProps {
  skills?: SkillItem[];
}

interface CategoryConfig {
  title: string;
  shortLabel: string;
  subtitle: string;
  priority: number;
}

// Known category display configurations
const KNOWN_CATEGORIES: { [key: string]: CategoryConfig } = {
  frontend: {
    title: 'Frontend & Languages',
    shortLabel: 'Frontend',
    subtitle: 'Web technologies & modern UI',
    priority: 1,
  },
  backend: {
    title: 'Backend & Frameworks',
    shortLabel: 'Backend',
    subtitle: 'Server-side development & APIs',
    priority: 2,
  },
  database: {
    title: 'Databases & ORMs',
    shortLabel: 'Databases',
    subtitle: 'Data management & database tools',
    priority: 3,
  },
  databases: {
    title: 'Databases & ORMs',
    shortLabel: 'Databases',
    subtitle: 'Data management & database tools',
    priority: 3,
  },
  tools: {
    title: 'Tools & Version Control',
    shortLabel: 'Tools',
    subtitle: 'Development tools & workflow',
    priority: 4,
  },
  devops: {
    title: 'DevOps & Cloud',
    shortLabel: 'DevOps',
    subtitle: 'CI/CD, containers & cloud infrastructure',
    priority: 5,
  },
  cloud: {
    title: 'Cloud & Infrastructure',
    shortLabel: 'Cloud',
    subtitle: 'Cloud services, hosting & deployment',
    priority: 6,
  },
  mobile: {
    title: 'Mobile Development',
    shortLabel: 'Mobile',
    subtitle: 'Cross-platform & native mobile apps',
    priority: 7,
  },
  ai: {
    title: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    subtitle: 'Intelligent systems & model workflows',
    priority: 8,
  },
  design: {
    title: 'UI/UX & Design',
    shortLabel: 'Design',
    subtitle: 'Interface design & design systems',
    priority: 9,
  },
};

export default function SkillsSection({ skills = [] }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    const rafId = requestAnimationFrame(update);
    mq.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener('change', update);
    };
  }, []);

  // Trigger the single clockwise lap once the section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  const canAnimateLoop =
    hasEntered &&
    !hasFinished &&
    activeTab === 'all' &&
    skills.length >= 10 &&
    !isPaused &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!canAnimateLoop) return;
    const id = setInterval(() => {
      setStep((prev) => {
        const next = prev + 1;
        if (next >= 10) {
          setHasFinished(true);
          return 10;
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, [canAnimateLoop]);

  const sectionHeader = (
    <div>
      <h2 className={`${manrope.className} text-xl sm:text-2xl font-extrabold tracking-tight text-[#16233B] dark:text-[#f4f6fb]`}>
        What I <span className="text-[#2B54E8] dark:text-[#7C96FF]">Work With</span>
      </h2>
      <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
        Tools and technologies I use to take ideas from database to deployment.
      </p>
    </div>
  );

  // If no skills are in database, show friendly empty state
  if (!skills || skills.length === 0) {
    return (
      <section id="skills" className="scroll-mt-28 space-y-6 sm:space-y-8">
        {sectionHeader}
        <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 bg-[var(--bg-card)] border border-[var(--border)] shadow-lg text-center">
          <p className="text-xs sm:text-[13px] text-[var(--text-muted)]">
            Technical skills will appear here shortly. Add them via the Admin Panel.
          </p>
        </div>
      </section>
    );
  }

  // Dynamically group skills by their category from DB
  const groupedCategoriesMap = new Map<string, { rawCategory: string; items: SkillItem[] }>();

  skills.forEach((skill) => {
    const rawCat = (skill.category || 'Other').trim();
    const key = rawCat.toLowerCase();

    if (!groupedCategoriesMap.has(key)) {
      groupedCategoriesMap.set(key, { rawCategory: rawCat, items: [] });
    }
    groupedCategoriesMap.get(key)!.items.push(skill);
  });

  // Convert map to sorted category list
  const categoryList = Array.from(groupedCategoriesMap.entries()).map(([key, group]) => {
    const known = KNOWN_CATEGORIES[key];

    let priority = 100;
    let title = group.rawCategory;
    let shortLabel = group.rawCategory.split('&')[0].trim();
    let subtitle = 'Technologies & frameworks';

    if (known) {
      priority = known.priority;
      title = known.title;
      shortLabel = known.shortLabel;
      subtitle = known.subtitle;
    } else {
      if (key.includes('front')) {
        priority = 1;
        title = group.rawCategory.includes('&') ? group.rawCategory : 'Frontend & UI';
        shortLabel = 'Frontend';
        subtitle = 'Web technologies & client development';
      } else if (key.includes('back') || key.includes('server') || key.includes('api')) {
        priority = 2;
        title = group.rawCategory.includes('&') ? group.rawCategory : 'Backend & Architecture';
        shortLabel = 'Backend';
        subtitle = 'Server-side development & APIs';
      } else if (key.includes('data') || key.includes('orm') || key.includes('sql')) {
        priority = 3;
        title = group.rawCategory.includes('&') ? group.rawCategory : 'Databases & Storage';
        shortLabel = 'Databases';
        subtitle = 'Data management & database systems';
      } else if (key.includes('tool') || key.includes('version') || key.includes('git')) {
        priority = 4;
        title = group.rawCategory.includes('&') ? group.rawCategory : 'Tools & Workflow';
        shortLabel = 'Tools';
        subtitle = 'Development tools & version control';
      } else if (key.includes('devops') || key.includes('cloud') || key.includes('infra')) {
        priority = 5;
        shortLabel = 'Cloud';
        subtitle = 'Deployment, CI/CD & cloud services';
      } else if (key.includes('mobile')) {
        priority = 6;
        shortLabel = 'Mobile';
        subtitle = 'Mobile application development';
      } else if (key.includes('ai') || key.includes('ml') || key.includes('learn')) {
        priority = 7;
        shortLabel = 'AI & ML';
        subtitle = 'Artificial intelligence & algorithms';
      } else if (key.includes('design') || key.includes('ux') || key.includes('ui')) {
        priority = 8;
        shortLabel = 'Design';
        subtitle = 'Interface design & prototyping';
      }
    }

    const sortedItems = [...group.items].sort((a, b) => {
      const profA = a.proficiency_level ?? 0;
      const profB = b.proficiency_level ?? 0;
      if (profB !== profA) return profB - profA;
      return a.name.localeCompare(b.name);
    });

    return {
      key,
      title,
      shortLabel,
      subtitle,
      priority,
      items: sortedItems,
    };
  });

  categoryList.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return a.title.localeCompare(b.title);
  });

  const tabs = [
    { key: 'all', label: 'All Skills', shortLabel: 'Skills' },
    ...categoryList.map((c) => ({ key: c.key, label: c.title, shortLabel: c.shortLabel })),
  ];

  const validActiveTab = tabs.some((t) => t.key === activeTab) ? activeTab : 'all';
  const activeTabInfo = tabs.find((t) => t.key === validActiveTab) ?? tabs[0];

  const allOrderedSkills = categoryList.flatMap((c) => c.items);
  const coreShowcaseSkills = allOrderedSkills.filter((s) =>
    DEFAULT_CORE_SKILL_NAMES.has(s.name.trim().toLowerCase())
  );
  const otherSkills = allOrderedSkills.filter(
    (s) => !DEFAULT_CORE_SKILL_NAMES.has(s.name.trim().toLowerCase())
  );
  const defaultShowcaseSkills = [...coreShowcaseSkills, ...otherSkills].slice(0, 10);

  const desktopSkills =
    validActiveTab === 'all'
      ? defaultShowcaseSkills
      : categoryList.find((c) => c.key === validActiveTab)?.items ?? [];

  return (
    <section ref={sectionRef} id="skills" className="scroll-mt-28 space-y-6 sm:space-y-8">
      {sectionHeader}

      {/* Full-Width Outer Card Container with Even Top & Bottom Padding */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="w-full rounded-2xl sm:rounded-3xl p-2.5 sm:p-6 md:px-9 md:py-8 transition-all duration-300 bg-[var(--bg-card)] border border-[var(--border)] shadow-lg"
      >

        {/* ── Unified Responsive Layout (exact 5-col miniature on mobile, roomy 5-col on desktop) ── */}
        <div className="flex items-center gap-1.5 sm:gap-5 md:gap-8 lg:gap-10">
          {/* Left: Vertical Rotated Label + Accent Bar */}
          <div className="shrink-0 flex items-center gap-1 sm:gap-2.5 self-center select-none w-5 sm:w-8 md:w-10 justify-center">
            <span
              className="text-[9px] sm:text-xs md:text-sm font-bold tracking-wide sm:tracking-wider text-[var(--text)] whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {activeTabInfo.shortLabel}
            </span>
            <span
              aria-hidden="true"
              className="w-[2px] md:w-[3px] h-10 md:h-16 rounded-full bg-[#2B54E8] dark:bg-[#5B7CFA]"
            />
          </div>

          {/* Center: Clockwise 2×5 Animated Loop (All Skills = 10) or Static Filtered Grid */}
          {validActiveTab === 'all' && desktopSkills.length === 10 ? (
            <div className="flex-1 min-w-0 relative h-[116px] sm:h-[156px] md:h-[172px] lg:h-[188px] -m-[3px] sm:-m-1.5 md:-m-2 lg:-m-2.5">
              {desktopSkills.map((skill, index) => {
                const badge = getTechBadge(skill.name);
                const slot = CLOCKWISE_SLOTS[(index + step) % 10];
                return (
                  <div
                    key={skill.id ?? `${skill.category}-${skill.name}`}
                    style={{
                      transform: `translate(${slot.col * 100}%, ${slot.row * 100}%)`,
                    }}
                    className="absolute top-0 left-0 w-[20%] h-[50%] p-[3px] sm:p-1.5 md:p-2 lg:p-2.5 transition-transform duration-[1200ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform"
                  >
                    <div
                      title={
                        skill.proficiency_level
                          ? `${badge.displayName} • ${skill.proficiency_level}% proficiency`
                          : badge.displayName
                      }
                      className="group w-full h-full rounded-lg sm:rounded-xl bg-[var(--bg)] border border-[var(--border)]/80 shadow-[0_3px_8px_rgba(0,0,0,0.05)] md:shadow-[0_5px_14px_rgba(0,0,0,0.05)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 hover:shadow-md hover:border-[#222222]/35 dark:hover:border-[#f4f4f5]/35 transition-all duration-200 flex flex-col items-center justify-center gap-0 md:gap-1.5 p-0.5 sm:p-1.5 md:p-2 select-none cursor-default overflow-hidden"
                    >
                      <div className="flex items-center justify-center scale-[0.68] sm:scale-[0.9] md:scale-[0.95] lg:scale-100 transition-transform duration-200 group-hover:scale-[0.76] md:group-hover:scale-105 lg:group-hover:scale-110">
                        {badge.icon}
                      </div>
                      <span className="text-[6.5px] sm:text-[9px] md:text-[9.5px] lg:text-[10px] font-semibold uppercase tracking-tight sm:tracking-wide md:tracking-wider text-[var(--text)]/90 group-hover:text-[var(--text)] text-center leading-none sm:leading-tight truncate w-full px-0.5 -mt-0.5 sm:mt-0">
                        {badge.displayName}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 min-w-0 grid grid-cols-5 gap-1.5 sm:gap-3 md:gap-4 lg:gap-5">
              {desktopSkills.map((skill) => {
                const badge = getTechBadge(skill.name);
                return (
                  <div
                    key={skill.id ?? `${skill.category}-${skill.name}`}
                    title={
                      skill.proficiency_level
                        ? `${badge.displayName} • ${skill.proficiency_level}% proficiency`
                        : badge.displayName
                    }
                    className="group w-full h-[52px] sm:h-[66px] md:h-[70px] lg:h-[74px] rounded-lg sm:rounded-xl bg-[var(--bg)] border border-[var(--border)]/80 shadow-[0_3px_8px_rgba(0,0,0,0.05)] md:shadow-[0_5px_14px_rgba(0,0,0,0.05)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 hover:shadow-md hover:border-[#222222]/35 dark:hover:border-[#f4f4f5]/35 transition-all duration-200 flex flex-col items-center justify-center gap-0 md:gap-1.5 p-0.5 sm:p-1.5 md:p-2 select-none cursor-default overflow-hidden"
                  >
                    <div className="flex items-center justify-center scale-[0.68] sm:scale-[0.9] md:scale-[0.95] lg:scale-100 transition-transform duration-200 group-hover:scale-[0.76] md:group-hover:scale-105 lg:group-hover:scale-110">
                      {badge.icon}
                    </div>
                    <span className="text-[6.5px] sm:text-[9px] md:text-[9.5px] lg:text-[10px] font-semibold uppercase tracking-tight sm:tracking-wide md:tracking-wider text-[var(--text)]/90 group-hover:text-[var(--text)] text-center leading-none sm:leading-tight truncate w-full px-0.5 -mt-0.5 sm:mt-0">
                      {badge.displayName}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Right: Vertical Category Indicator Bars */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            aria-orientation="vertical"
            className="shrink-0 flex flex-col items-center justify-center gap-1 sm:gap-2 md:gap-2.5 self-center"
          >
            {tabs.map((tab) => {
              const isActive = tab.key === validActiveTab;
              return (
                <div key={tab.key} className="relative group/tab flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute right-5 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-md bg-[#1a1a1a] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] opacity-0 translate-x-1 group-hover/tab:opacity-100 group-hover/tab:translate-x-0 transition-all duration-200 z-20"
                  >
                    {tab.label}
                  </span>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={tab.label}
                    onClick={() => setActiveTab(tab.key)}
                    className="py-0.5 px-0.5 sm:px-1 md:px-2 flex items-center justify-center cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block w-[2px] md:w-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? 'h-5 sm:h-7 md:h-9 bg-[#2B54E8] dark:bg-[#5B7CFA]'
                          : 'h-4 sm:h-5 md:h-7 bg-[var(--border)] group-hover/tab:bg-[#5B7CFA]'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
