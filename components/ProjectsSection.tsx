'use client';

import { useState } from 'react';

export interface ProjectItem {
  id: number | string;
  title: string;
  image_url?: string | null;
  live_url?: string | null;
  github_url?: string | null;
  tech_stack?: string[] | null;
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  titleFontClassName: string;
}

function getDefaultProjectId(projects: ProjectItem[]): ProjectItem['id'] | null {
  if (projects.length === 0) return null;
  const ecommerce = projects.find((p) => /e-?\s?commerce/i.test(p.title));
  return (ecommerce ?? projects[0]).id;
}

/** Displays project filter buttons on mobile (defaulting to E-commerce) and the full 2-column grid on desktop. */
export default function ProjectsSection({ projects, titleFontClassName }: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState<ProjectItem['id'] | null>(() =>
    getDefaultProjectId(projects)
  );

  const activeId =
    selectedId !== null && projects.some((p) => p.id === selectedId)
      ? selectedId
      : getDefaultProjectId(projects);

  return (
    <div className="space-y-4 md:space-y-0">
      {/* Mobile-only unified segmented filter control */}
      {projects.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex md:hidden items-center gap-1 p-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xs overflow-x-auto"
        >
          {projects.map((project) => {
            const isSelected = project.id === activeId;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(project.id)}
                className={`flex-1 min-w-fit px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1a1a1a] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] shadow-sm'
                    : 'bg-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Projects Grid: single filtered card on mobile, full 2-column grid on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-y-5 md:gap-x-[5.8%]">
        {projects.map((project) => {
          const isSelected = project.id === activeId;
          const techStack = project.tech_stack ?? [];
          const imageElement = project.image_url ? (
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-1000 ease-out opacity-100"
            />
          ) : null;

          return (
            <div
              key={project.id}
              className={`w-full mx-auto flex-col space-y-2.5 group ${
                isSelected ? 'flex' : 'hidden md:flex'
              }`}
            >
              <div className="group/card w-full relative rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col justify-between min-h-[268px] sm:min-h-[292px] border-[var(--border)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 hover:shadow-xl bg-[var(--bg-card)] shadow-md">
                {/* Background Project Image - Crystal Clear (No Blur) */}
                {project.live_url ? (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className={`absolute inset-0 z-0 block cursor-pointer ${
                      project.image_url
                        ? ''
                        : 'bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg)] dark:to-[#292c2b]/30'
                    }`}
                  >
                    {imageElement}
                  </a>
                ) : imageElement ? (
                  <div className="absolute inset-0 z-0">{imageElement}</div>
                ) : (
                  <div className="absolute inset-0 z-0 bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg)] dark:to-[#292c2b]/30" />
                )}

                <div className="relative z-10 pointer-events-none px-5 pt-5 pb-3 sm:px-6 sm:pt-6 sm:pb-3.5 flex-1 flex flex-col justify-end">
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-medium pt-1">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pointer-events-auto flex items-center gap-1.5 transition rounded-xl border px-3 py-2 text-[var(--text)] bg-[var(--bg-card)] border-[var(--border)] hover:border-[#222222] dark:hover:border-[#f4f4f5] shadow-sm"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        Source Code
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live preview of ${project.title}`}
                        title="Live Preview"
                        className="pointer-events-auto ml-auto w-16 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105 opacity-100 md:opacity-0 md:translate-y-1 md:pointer-events-none md:group-hover/card:opacity-100 md:group-hover/card:translate-y-0 md:group-hover/card:pointer-events-auto md:focus-visible:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:pointer-events-auto bg-white/35 text-[#111111] border border-white/60 hover:bg-white/55 dark:bg-white/25 dark:text-[#111111] dark:border-white/40 dark:hover:bg-white/40 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] group/btn"
                      >
                        <svg
                          className="w-6 h-6 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.75)]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 19L19 5" />
                          <path d="M9.5 5H19V14.5" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 px-1 pt-0.5">
                <h3
                  className={`${titleFontClassName} text-lg sm:text-xl font-bold tracking-tight transition text-[var(--text)] group-hover:text-[#222222] dark:group-hover:text-[#f4f4f5] pb-2 border-b border-[var(--border)]/70`}
                >
                  <span className="inline-block origin-left scale-y-110">{project.title}</span>
                </h3>

                {techStack.length > 0 && (
                  <div className="w-full rounded-xl border border-[var(--border)] bg-[#F7F7F7] dark:bg-[var(--bg-card)] shadow-sm overflow-hidden py-2">
                    <div
                      className="group/marquee w-full overflow-hidden"
                      style={{
                        maskImage:
                          'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
                        WebkitMaskImage:
                          'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
                      }}
                    >
                      <div
                        className="flex w-max animate-tech-marquee"
                        style={{
                          ['--marquee-duration' as string]: `${Math.max(14, techStack.length * 3.2)}s`,
                        }}
                      >
                        <div className="flex shrink-0 items-center gap-2 pr-2">
                          {techStack.map((tech, i) => (
                            <span
                              key={`a-${i}`}
                              className="inline-block whitespace-nowrap text-[11px] sm:text-xs px-2.5 py-1 rounded-lg font-mono font-medium bg-white/85 dark:bg-[var(--bg)]/70 text-[#222222] dark:text-[#f4f4f5] border border-[var(--border)]/80 transition-colors duration-200 hover:border-[#222222]/50 dark:hover:border-[#f4f4f5]/50 cursor-default"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div aria-hidden="true" className="flex shrink-0 items-center gap-2 pr-2">
                          {techStack.map((tech, i) => (
                            <span
                              key={`b-${i}`}
                              className="inline-block whitespace-nowrap text-[11px] sm:text-xs px-2.5 py-1 rounded-lg font-mono font-medium bg-white/85 dark:bg-[var(--bg)]/70 text-[#222222] dark:text-[#f4f4f5] border border-[var(--border)]/80 transition-colors duration-200 hover:border-[#222222]/50 dark:hover:border-[#f4f4f5]/50 cursor-default"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
