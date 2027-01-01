'use client';

import { useState, useEffect } from 'react';
import { Manrope } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
});

interface TypewriterProps {
  fullName: string;
  title: string;
  variant?: 'default' | 'banner' | 'desktop';
  asHeading?: boolean;
}

export default function TypewriterTitle({
  fullName,
  title,
  variant = 'default',
  asHeading = true,
}: TypewriterProps) {
  const nameParts = fullName.split(' ');
  const shortName = nameParts.length > 2 ? `${nameParts[0]} ${nameParts[1]}` : fullName;

  const line1 = shortName;
  const line2 = title;

  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');

  // Start right away with step 1, ending permanently at 'done'
  const [step, setStep] = useState<1 | 2 | 'done'>(1);

  useEffect(() => {
    if (step === 'done') return;

    let timer: NodeJS.Timeout;

    if (step === 1) {
      if (text1.length < line1.length) {
        timer = setTimeout(() => setText1(line1.slice(0, text1.length + 1)), 80);
      } else {
        timer = setTimeout(() => setStep(2), 350);
      }
    } else if (step === 2) {
      if (text2.length < line2.length) {
        timer = setTimeout(() => setText2(line2.slice(0, text2.length + 1)), 70);
      } else {
        timer = setTimeout(() => setStep('done'), 0);
      }
    }

    return () => clearTimeout(timer);
  }, [text1, text2, step, line1, line2]);

  const HeadingTag = asHeading ? 'h1' : 'p';

  if (variant === 'banner') {
    return (
      <div className={`${manrope.className} w-full flex flex-col items-center text-center justify-center space-y-1.5 select-none`}>
        <HeadingTag className="text-[clamp(30px,8.6vw,44px)] whitespace-nowrap font-extrabold tracking-tight leading-[1.08] text-[#16233B] dark:text-[#f4f6fb]">
          <span className="sr-only">{line1}</span>
          <span aria-hidden="true">{text1}</span>
          {step === 1 && <span aria-hidden="true" className="animate-pulse text-[#16233B] dark:text-[#f4f6fb] font-extrabold ml-1">|</span>}
        </HeadingTag>
        <p className="text-[15px] font-bold tracking-tight leading-snug text-[#2B54E8] dark:text-[#7C96FF] min-h-[1.4em]">
          <span className="sr-only">{line2}</span>
          <span aria-hidden="true">{text2}</span>
          {step === 2 && <span aria-hidden="true" className="animate-pulse text-[#2B54E8] dark:text-[#7C96FF] font-bold ml-1">|</span>}
        </p>
      </div>
    );
  }

  if (variant === 'desktop') {
    return (
      <div className={`${manrope.className} w-full flex flex-col justify-start space-y-2.5 select-none`}>
        <HeadingTag className="text-5xl lg:text-[58px] whitespace-nowrap font-extrabold tracking-tight leading-[1.06] text-[#16233B] dark:text-[#f4f4f5]">
          <span className="sr-only">{line1}</span>
          <span aria-hidden="true">{text1}</span>
          {step === 1 && <span aria-hidden="true" className="animate-pulse text-[#16233B] dark:text-[#f4f4f5] font-extrabold ml-1">|</span>}
        </HeadingTag>
        <p className="text-xl lg:text-[26px] font-bold tracking-tight leading-snug text-[#2B54E8] dark:text-[#7C96FF] min-h-[1.35em]">
          <span className="sr-only">{line2}</span>
          <span aria-hidden="true">{text2}</span>
          {step === 2 && <span aria-hidden="true" className="animate-pulse text-[#2B54E8] dark:text-[#7C96FF] font-bold ml-1">|</span>}
        </p>
      </div>
    );
  }

  // Double drop-shadow style string for Tailwind dark mode
  const attractiveShadow = "dark:[filter:drop-shadow(0px_2px_4px_rgba(0,0,0,0.8))]";

  return (
    <div className={`${manrope.className} w-full flex flex-col justify-start space-y-2 h-auto md:min-h-[124px] select-none`}>
      {/* Line 1: Name */}
      <HeadingTag className={`text-[clamp(28px,8.6vw,44px)] sm:text-6xl lg:text-[72px] whitespace-nowrap font-[630] md:font-bold tracking-tight leading-[1.08] text-[#111111] dark:text-[#f4f4f5] ${attractiveShadow}`}>
        <span className="sr-only">{line1}</span>
        <span aria-hidden="true">{text1}</span>
        {step === 1 && <span aria-hidden="true" className="animate-pulse text-[#111111] dark:text-[#f4f4f5] font-[630] md:font-bold ml-1">|</span>}
      </HeadingTag>

      {/* Line 2: Title */}
      <p className={`text-[13px] sm:text-[21px] lg:text-[24px] font-medium tracking-tight leading-snug text-[var(--text-muted)] ${attractiveShadow}`}>
        <span className="sr-only">{line2}</span>
        <span aria-hidden="true">{text2}</span>
        {step === 2 && <span aria-hidden="true" className="animate-pulse text-[var(--text-muted)] font-medium ml-1">|</span>}
      </p>
    </div>
  );
}
