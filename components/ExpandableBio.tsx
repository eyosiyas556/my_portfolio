'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface ExpandableBioProps {
  bio: string;
  align?: 'left' | 'center';
}

/** Displays a compact bio clamped to 5 lines by default, with a dropdown toggle when overflowing. */
export default function ExpandableBio({ bio, align = 'left' }: ExpandableBioProps) {
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkOverflow = () => {
      if (!expanded) {
        setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
      }
    };

    const rafId = requestAnimationFrame(checkOverflow);
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [bio, expanded]);

  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p
        ref={textRef}
        className={`text-sm sm:text-base leading-relaxed text-[var(--text)]/90 dark:text-[var(--text-muted)] font-normal transition-all duration-200 ${
          expanded ? '' : 'line-clamp-5'
        }`}
      >
        {bio}
      </p>

      {(isOverflowing || expanded) && (
        <div className={`flex mt-1 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Show less bio' : 'Show full bio'}
            title={expanded ? 'Show less' : 'Read more'}
            className="inline-flex items-center justify-center w-7 h-5 rounded-md text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-card)] border border-transparent hover:border-[var(--border)] transition-all duration-200 cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
