'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  User,
  Briefcase,
  LayoutGrid,
  Layers,
  GitBranch,
  MessageSquareQuote,
  Mail,
  Inbox,
  ArrowLeft,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  profileImageUrl?: string | null;
}

export default function Navbar({ profileImageUrl }: NavbarProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  const [activeSection, setActiveSection] = useState('about');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [overlayPhase, setOverlayPhase] = useState<'idle' | 'covering' | 'revealing'>('idle');
  const isJumpingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTransitionTimers();
  }, []);

  const sections = useMemo(
    () =>
      isAdmin
        ? (['about', 'experience', 'projects', 'skills', 'testimonials', 'contact', 'messages'] as const)
        : (['about', 'experience', 'projects', 'skills', 'github-contributions', 'testimonials', 'contact'] as const),
    [isAdmin]
  );

  useEffect(() => {
    const handleScroll = () => {
      if (isJumpingRef.current) return;
      if (window.scrollY < 100) {
        setActiveSection(sections[0]);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      const probe = Math.min(320, window.innerHeight * 0.35);
      let current: string = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= probe) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const jumpToSection = (sectionId: string) => {
    if (sectionId === 'about' && !isAdmin) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setActiveSection('about');
      window.history.pushState(null, '', '#about');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
      setActiveSection(sectionId);
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  const triggerSectionReveal = (sectionId: string) => {
    const targets: HTMLElement[] =
      sectionId === 'about' && !isAdmin
        ? Array.from(document.querySelectorAll('main > section'))
        : (() => {
            const el = document.getElementById(sectionId);
            return el ? [el] : [];
          })();

    targets.forEach((el) => {
      el.classList.remove('section-step-reveal');
      void el.offsetWidth;
      el.classList.add('section-step-reveal');
    });

    timersRef.current.push(
      window.setTimeout(() => {
        targets.forEach((el) => el.classList.remove('section-step-reveal'));
      }, 480)
    );
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const isTopJump = sectionId === 'about' && !isAdmin;
    const targetEl = isTopJump ? null : document.getElementById(sectionId);
    if (!isTopJump && !targetEl) return;

    e.preventDefault();

    const alreadyAtTarget = isTopJump
      ? window.scrollY < 80
      : targetEl !== null &&
        sectionId === activeSection &&
        Math.abs(targetEl.getBoundingClientRect().top) < 120;

    if (alreadyAtTarget) return;

    clearTransitionTimers();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      jumpToSection(sectionId);
      return;
    }

    isJumpingRef.current = true;
    setActiveSection(sectionId);
    setOverlayPhase('covering');

    timersRef.current.push(
      window.setTimeout(() => {
        jumpToSection(sectionId);
        triggerSectionReveal(sectionId);
        setOverlayPhase('revealing');
      }, 40)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setOverlayPhase('idle');
        isJumpingRef.current = false;
      }, 240)
    );
  };

  /** Computes the macOS-style vertical wave transform and horizontal spacing based on distance from the hovered dock item. */
  const getWaveClass = (index: number) => {
    const base = 'transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]';
    if (hoveredIndex === null) return `${base} translate-y-0 scale-100 mx-0`;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return `${base} -translate-y-2 sm:-translate-y-2.5 scale-115 sm:scale-125 mx-0.5 sm:mx-1.5 z-20`;
    if (distance === 1) return `${base} -translate-y-0.5 sm:-translate-y-1 scale-105 sm:scale-110 mx-0 sm:mx-0.5 z-10`;
    if (distance === 2) return `${base} -translate-y-0.5 scale-[1.03] mx-0`;
    return `${base} translate-y-0 scale-100 mx-0`;
  };

  const labels: Record<string, string> = {
    about: isAdmin ? 'Profile' : 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    'github-contributions': 'Contributions',
    testimonials: 'Testimonials',
    contact: 'Contact',
    messages: 'Messages',
  };

  const icons: Record<string, React.ReactNode> = {
    about: <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    experience: <Briefcase className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    projects: <LayoutGrid className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    skills: <Layers className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    'github-contributions': <GitBranch className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    testimonials: <MessageSquareQuote className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    contact: <Mail className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
    messages: <Inbox className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />,
  };

  const tooltipClass =
    'pointer-events-none hidden sm:block absolute -top-12 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-md bg-[#16233B] text-white dark:bg-[#2B54E8] dark:text-white opacity-0 translate-y-1 group-hover/dock:opacity-100 group-hover/dock:translate-y-0 transition-all duration-200 z-30';

  const themeIndex = sections.length + 1;
  const viewSiteIndex = sections.length + 2;

  return (
    <>
      {overlayPhase !== 'idle' && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-40 bg-[var(--bg)] transition-opacity ${
            overlayPhase === 'covering'
              ? 'opacity-100 duration-75 ease-out pointer-events-auto'
              : 'opacity-0 duration-150 ease-out pointer-events-none'
          }`}
        />
      )}
      <nav
        aria-label="Primary"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]"
      >
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        className={`flex items-center py-1.5 sm:py-2 rounded-2xl border backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-out overflow-visible bg-white/85 border-[#E5E9F0] hover:border-[#2B54E8]/30 shadow-[0_10px_35px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-[#161D2B]/85 dark:border-[#253047] dark:hover:border-[#5B7CFA]/40 dark:shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] ${
          hoveredIndex !== null ? 'gap-0.5 sm:gap-1.5 px-2 sm:px-4' : 'gap-0 sm:gap-1 px-1.5 sm:px-3'
        }`}
      >
        {/* Left: Profile Avatar / Brand */}
        <div
          onMouseEnter={() => setHoveredIndex(0)}
          className="relative group/dock shrink-0"
        >
          <span aria-hidden="true" className={tooltipClass}>
            {isAdmin ? 'Admin' : 'Eyosiyas'}
          </span>
          <div className={getWaveClass(0)}>
            {isAdmin ? (
              <Link
                href="/"
                aria-label="Back to portfolio"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center active:scale-95 transition-transform duration-150"
              >
                <span className="w-7 h-8 sm:w-9 sm:h-10 rounded-xl flex items-center justify-center font-extrabold text-xs bg-[#222222] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] shadow-xs">
                  E.
                </span>
              </Link>
            ) : (
              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, 'about')}
                aria-label="Back to top"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center active:scale-95 transition-transform duration-150"
              >
                {profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Eyosiyas"
                    className="w-7 h-8 sm:w-9 sm:h-10 rounded-xl object-cover object-top border border-[var(--border)] shadow-xs"
                  />
                ) : (
                  <span className="w-7 h-8 sm:w-9 sm:h-10 rounded-xl flex items-center justify-center font-extrabold text-xs bg-[#222222] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] shadow-xs">
                    E.
                  </span>
                )}
              </a>
            )}
          </div>
        </div>

        <span aria-hidden="true" className="w-px h-5 sm:h-6 mx-1 sm:mx-1.5 shrink-0 bg-[var(--border)]" />

        {/* Middle: Section Navigation Icons */}
        <div
          className={`flex items-center shrink-0 transition-all duration-300 ease-out ${
            hoveredIndex !== null ? 'gap-0.5 sm:gap-1.5' : 'gap-0 sm:gap-1'
          }`}
        >
          {sections.map((s, idx) => {
            const itemIndex = idx + 1;
            const isActive = activeSection === s;
            return (
              <div
                key={s}
                onMouseEnter={() => setHoveredIndex(itemIndex)}
                className={`relative group/dock shrink-0 ${!isAdmin && s === 'testimonials' ? 'hidden sm:block' : ''}`}
              >
                <span aria-hidden="true" className={tooltipClass}>
                  {labels[s]}
                </span>
                <div className={getWaveClass(itemIndex)}>
                  <a
                    href={`#${s}`}
                    onClick={(e) => handleLinkClick(e, s)}
                    aria-label={labels[s]}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center transition-colors duration-200 active:scale-95 ${
                      isActive
                        ? 'bg-[#EEF2FF] text-[#2B54E8] dark:bg-[#2B54E8]/20 dark:text-[#9FB4FF]'
                        : 'text-[var(--text-muted)] hover:text-[#2B54E8] hover:bg-[#EEF2FF]/80 dark:hover:text-[#9FB4FF] dark:hover:bg-[#2B54E8]/15'
                    }`}
                  >
                    {icons[s]}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 sm:bottom-1.5 w-1 h-1 rounded-full bg-[#2B54E8] dark:bg-[#7C96FF]"
                      />
                    )}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <span aria-hidden="true" className="w-px h-5 sm:h-6 mx-1 sm:mx-1.5 shrink-0 bg-[var(--border)]" />

        {/* Right: Theme Toggle & Admin View Site */}
        <div className="flex items-center gap-0 sm:gap-1 shrink-0">
          <div
            onMouseEnter={() => setHoveredIndex(themeIndex)}
            className="relative group/dock shrink-0"
          >
            <span aria-hidden="true" className={tooltipClass}>
              Theme
            </span>
            <div className={getWaveClass(themeIndex)}>
              <ThemeToggle variant="dock" />
            </div>
          </div>

          {isAdmin && (
            <div
              onMouseEnter={() => setHoveredIndex(viewSiteIndex)}
              className="relative group/dock shrink-0"
            >
              <span aria-hidden="true" className={tooltipClass}>
                View Site
              </span>
              <div className={getWaveClass(viewSiteIndex)}>
                <Link
                  href="/"
                  aria-label="View Public Portfolio"
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center transition-colors duration-200 active:scale-95 text-[var(--text-muted)] hover:text-[#2B54E8] hover:bg-[#EEF2FF]/80 dark:hover:text-[#9FB4FF] dark:hover:bg-[#2B54E8]/15"
                >
                  <ArrowLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.85} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      </nav>
    </>
  );
}
