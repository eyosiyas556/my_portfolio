import { connection } from 'next/server';
import { Manrope } from 'next/font/google';
import { prisma } from '@/lib/prisma';

const manrope = Manrope({ subsets: ['latin'] });
import ContactForm from '@/components/ContactForm';
import TypewriterTitle from '@/components/TypewriterTitle';
import ExpandableBio from '@/components/ExpandableBio';
import ExperienceItem from '@/components/ExperienceItem';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialItem from '@/components/TestimonialItem';
import Navbar from '@/components/Navbar';
import MapEmbed from '@/components/MapEmbed';
import CopyEmail from '@/components/CopyEmail';
import RevealOnScroll from '@/components/RevealOnScroll';
import LiveReload from '@/components/LiveReload';
import SkillsSection from '@/components/SkillsSection';
import GitHubContributions from '@/components/GitHubContributions';
import { fetchGitHubContributions } from '@/lib/github';
import { FaGithub } from 'react-icons/fa';
import { Mail, MapPin, Briefcase } from 'lucide-react';

async function safeQuery<T>(queryFn: () => Promise<T>, fallback: T, retries = 2): Promise<T> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await queryFn();
    } catch (error) {
      if (attempt === retries) {
        console.error('Database query fallback triggered:', error);
        return fallback;
      }
      await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
    }
  }
  return fallback;
}

export default async function Home() {
  await connection();

  const [profile, contactInfo, experiences, projects, skills, testimonials] = await Promise.all([
    safeQuery(() => prisma.profile.findFirst(), null),
    safeQuery(() => prisma.contactInfo.findFirst(), null),
    safeQuery(() => prisma.experience.findMany({ orderBy: { id: 'desc' } }), []),
    safeQuery(() => prisma.project.findMany({ orderBy: { created_at: 'desc' } }), []),
    safeQuery(() => prisma.skill.findMany({ orderBy: [{ category: 'asc' }, { proficiency_level: 'desc' }] }), []),
    safeQuery(() => prisma.testimonial.findMany({ orderBy: { created_at: 'desc' } }), []),
  ]);

  const safeProfile = {
    full_name: profile?.full_name ?? 'Eyosiyas Fisseha Birhanie',
    title: profile?.title ?? 'Full-Stack Developer',
    bio: profile?.bio ?? 'Driven software engineering student at ASTU specializing in full-stack web development and backend architecture. I build scalable, secure enterprise solutions and high-performance web applications designed to solve real-world problems and drive operational efficiency.',
    profile_image_url: profile?.profile_image_url ?? null,
    github_url: profile?.github_url ?? null,
    linkedin_url: profile?.linkedin_url ?? null,
    telegram_url: profile?.telegram_url ?? null,
    instagram_url: profile?.instagram_url ?? null,
  };

  const safeContact = {
    email: contactInfo?.email ?? 'eyosiyas@example.com',
    location: contactInfo?.location ?? 'Adama, Ethiopia',
    availability_status: contactInfo?.availability_status ?? 'Available for Opportunities',
    phone: contactInfo?.phone ?? '',
  };

  const githubContributions = await fetchGitHubContributions(safeProfile.github_url);

  return (
    <div className="min-h-screen overflow-x-hidden transition-colors duration-300 bg-[var(--bg)] text-[var(--text)]">

      {/* Floating Bottom Dock Navbar */}
      <Navbar profileImageUrl={safeProfile.profile_image_url} />
      <LiveReload />

      {/* Main Container */}
      <main className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 pt-10 sm:pt-14 md:pt-3 pb-10 sm:pb-12 space-y-10 sm:space-y-16">

        {/* ── Hero ────────────────────────────────────────────── */}
        <section id="about" className="scroll-mt-28 py-2 sm:py-6 md:pt-2 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-y-5 md:gap-x-8 md:gap-y-8 items-start">

          {/* Full-Width Heading (2nd on mobile under photo, 1st on desktop) */}
          <div className="order-2 md:order-1 md:col-span-2 w-full text-[var(--text)] text-left">
            <TypewriterTitle
              fullName={safeProfile.full_name || 'Eyosiyas Fisseha Birhanie'}
              title={safeProfile.title || 'Full-Stack Developer'}
            />
          </div>

          {/* Left: Profile Picture (1st on mobile left-aligned, 2nd on desktop) */}
          {safeProfile.profile_image_url && (
            <div className="order-1 md:order-2 shrink-0 justify-self-start flex items-center justify-start">
              <div className="relative w-44 h-48 sm:w-52 sm:h-56 md:w-[228px] md:h-[244px] rounded-none overflow-hidden border border-[var(--border)] shadow-md group bg-[var(--bg-card)]">
                <img
                  src={safeProfile.profile_image_url}
                  alt={safeProfile.full_name || 'Eyosiyas'}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700 ease-out"
                />
              </div>
            </div>
          )}

          {/* Right: Pill, Bio, CTA Buttons & Social Icons (3rd on both mobile and desktop) */}
          <div className="order-3 md:order-3 flex-1 flex flex-col justify-between md:min-h-[244px] space-y-5 text-left">
            <div className="space-y-4">
              <div className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] shadow-xs">
                <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                <span>ASTU • {safeContact.location} • Software Engineering</span>
              </div>

              <ExpandableBio bio={safeProfile.bio} />
            </div>

            {/* Bottom Row: Action Buttons + Social Icons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center justify-start gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-[var(--bg-card)]/60 text-[var(--text)] border border-[#222222]/30 dark:border-[#f4f4f5]/30 hover:border-[#222222] dark:hover:border-[#f4f4f5] hover:bg-[var(--bg-card)]"
                >
                  View Projects <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-[#1a1a1a] text-white hover:bg-black dark:bg-[#f4f4f5] dark:text-[#1d1f1e] dark:hover:bg-white shadow-sm hover:scale-[1.02]"
                >
                  Let&apos;s Connect <span aria-hidden="true" className="md:hidden">↓</span><span aria-hidden="true" className="hidden md:inline">→</span>
                </a>
              </div>

              <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3 sm:gap-2.5">
                {[
                  {
                    url: safeProfile.github_url,
                    label: 'GitHub',
                    icon: <FaGithub className="w-[30px] h-[30px] sm:w-5 sm:h-5 text-[#24292F] dark:text-white" />,
                  },
                  {
                    url: safeProfile.linkedin_url,
                    label: 'LinkedIn',
                    icon: (
                      <svg viewBox="0 0 448 512" className="w-[30px] h-[30px] sm:w-5 sm:h-5" aria-hidden="true">
                        <rect x="48" y="80" width="352" height="352" rx="16" fill="#ffffff" />
                        <path
                          fill="#0A66C2"
                          d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
                        />
                      </svg>
                    ),
                  },
                  {
                    url: safeProfile.telegram_url,
                    label: 'Telegram',
                    icon: (
                      <svg viewBox="0 0 496 512" className="w-[30px] h-[30px] sm:w-5 sm:h-5" aria-hidden="true">
                        <defs>
                          <linearGradient id="hero-tg-grad" x1="50%" y1="0%" x2="50%" y2="100%">
                            <stop offset="0%" stopColor="#2AABEE" />
                            <stop offset="100%" stopColor="#229ED9" />
                          </linearGradient>
                        </defs>
                        <circle cx="248" cy="256" r="215" fill="#ffffff" />
                        <path
                          fill="url(#hero-tg-grad)"
                          d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z"
                        />
                      </svg>
                    ),
                  },
                  {
                    url: safeProfile.instagram_url,
                    label: 'Instagram',
                    icon: (
                      <svg viewBox="0 0 448 512" className="w-[30px] h-[30px] sm:w-5 sm:h-5" aria-hidden="true">
                        <defs>
                          <radialGradient id="hero-ig-grad-a" cx="30%" cy="107%" r="150%">
                            <stop offset="0%" stopColor="#FDF497" />
                            <stop offset="5%" stopColor="#FDF497" />
                            <stop offset="45%" stopColor="#FD5949" />
                            <stop offset="60%" stopColor="#D6249F" />
                            <stop offset="90%" stopColor="#285AEB" />
                          </radialGradient>
                        </defs>
                        <rect x="0" y="32" width="448" height="448" rx="108" fill="url(#hero-ig-grad-a)" />
                        <g transform="translate(224 256) scale(0.76) translate(-224 -256)">
                          <path
                            fill="#ffffff"
                            d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
                          />
                        </g>
                      </svg>
                    ),
                  },
                ]
                  .filter((item) => Boolean(item.url))
                  .map((item) => (
                    <div key={item.label} className="relative group/social flex-1 sm:flex-none">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-md bg-[#1a1a1a] text-white dark:bg-[#f4f4f5] dark:text-[#1d1f1e] opacity-0 translate-y-1 group-hover/social:opacity-100 group-hover/social:translate-y-0 group-focus-within/social:opacity-100 group-focus-within/social:translate-y-0 transition-all duration-200 z-20"
                      >
                        {item.label}
                      </span>
                      <a
                        href={item.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="w-full h-[56px] sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ease-out group-hover/social:-translate-y-1 group-hover/social:scale-105 sm:group-hover/social:scale-110 bg-[var(--bg-card)] border-[var(--border)] group-hover/social:border-[#222222]/50 dark:group-hover/social:border-[#f4f4f5]/50 shadow-xs group-hover/social:shadow-md"
                      >
                        <span className="transition-transform duration-300 group-hover/social:rotate-6">
                          {item.icon}
                        </span>
                      </a>
                    </div>
                  ))}
              </div>
            </div>
          </div>

        </section>

        {/* ── Experience & Timeline ───────────────────────────── */}
        <RevealOnScroll>
          <section id="experience" className="scroll-mt-28 space-y-6 sm:space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#F7F7F7] text-[#222222] border border-[#dcdcdc] shadow-sm dark:bg-[#292c2b] dark:text-[#f4f4f5] dark:border-[#3d4240]">
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] dark:text-[#f4f4f5]">
                  Experience <span className="font-normal text-[var(--text-muted)]">&amp; Education</span>
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">Academic milestones, internships &amp; engineering journey</p>
              </div>
            </div>

            {experiences.length > 0 ? (
              <div className="relative border-l-2 border-[#222222]/30 dark:border-[#f4f4f5]/30 ml-4 sm:ml-6 space-y-8 py-2">
                {experiences.map((exp) => (
                  <ExperienceItem
                    key={exp.id}
                    role={exp.role}
                    company={exp.company}
                    period={exp.period}
                    type={exp.type}
                    description={exp.description}
                  />
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-4 p-6 rounded-2xl border border-dashed border-[#222222]/20 bg-[#F7F7F7] dark:border-[#3d4240] dark:bg-[#292c2b] text-[var(--text-muted)]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#222222]/5 dark:bg-[#f4f4f5]/10 border border-[#222222]/10 dark:border-[#f4f4f5]/20 text-[#222222] dark:text-[#f4f4f5]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Experience coming soon</p>
                  <p className="text-xs mt-0.5">Internships, projects and education will appear here.</p>
                </div>
              </div>
            )}
          </section>
        </RevealOnScroll>

        {/* ── Projects (Crystal Clear Background Images) ─────── */}
        <RevealOnScroll>
          <section id="projects" className="scroll-mt-28 space-y-6 sm:space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#F7F7F7] text-[#222222] border border-[#dcdcdc] shadow-sm dark:bg-[#292c2b] dark:text-[#f4f4f5] dark:border-[#3d4240]">
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] dark:text-[#f4f4f5]">
                  Things <span className="font-normal text-[var(--text-muted)]">I&rsquo;ve Built</span>
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">High-performance enterprise systems &amp; web applications</p>
              </div>
            </div>

            <ProjectsSection projects={projects} titleFontClassName={manrope.className} />
          </section>
        </RevealOnScroll>

        {/* ── Skills (Icon-Based Standard Showcase) ─────────────── */}
        <RevealOnScroll>
          <SkillsSection skills={skills} />
        </RevealOnScroll>

        {/* ── GitHub Contributions ──────────────────────────────── */}
        {githubContributions && (
          <RevealOnScroll>
            <GitHubContributions data={githubContributions} />
          </RevealOnScroll>
        )}

        {/* ── Testimonials / Recommendations ───────────────────── */}
        {testimonials.length > 0 && (
          <RevealOnScroll>
            <section id="testimonials" className="scroll-mt-28 space-y-6 sm:space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F7F7F7] text-[#222222] border border-[#dcdcdc] shadow-sm dark:bg-[#292c2b] dark:text-[#f4f4f5] dark:border-[#3d4240]">
                  <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] dark:text-[#f4f4f5]">
                    Recommendations <span className="font-normal text-[var(--text-muted)]">&amp; Testimonials</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">Endorsements from professors and mentors</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
                {testimonials.map((item) => (
                  <TestimonialItem
                    key={item.id}
                    author={item.author}
                    role={item.role}
                    quote={item.quote}
                    avatar={item.avatar}
                  />
                ))}
              </div>
            </section>
          </RevealOnScroll>
        )}

        {/* ── Contact & Map (Map Hidden on Mobile, Visible on Desktop) ── */}
        <RevealOnScroll className="mt-5! sm:mt-8!">
          <section id="contact" className="scroll-mt-28 space-y-6 sm:space-y-8 pt-5 sm:pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#F7F7F7] text-[#222222] border border-[#dcdcdc] shadow-sm dark:bg-[#292c2b] dark:text-[#f4f4f5] dark:border-[#3d4240]">
                  <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] dark:text-[#f4f4f5]">
                    Get In <span className="font-normal text-[var(--text-muted)]">Touch</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">Let&apos;s build something exceptional together</p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono shadow-md bg-[#F7F7F7] border border-[#dcdcdc] text-[#222222] dark:bg-[#292c2b] dark:border-[#3d4240] dark:text-[#f4f4f5] font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#222222] dark:bg-[#f4f4f5] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#222222] dark:bg-[#f4f4f5]"></span>
                </span>
                {safeContact.availability_status || 'Available for Opportunities'}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

              {/* Left: Contact Form Card (Spans full width on mobile, 6 cols on desktop) */}
              <div className="lg:col-span-6 rounded-2xl p-4 sm:p-5 space-y-3 shadow-lg flex flex-col justify-between transition-all duration-300 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40">
                <div>
                  <h3 className="text-base font-bold mb-0.5 text-[var(--text)]">Send a Message</h3>
                  <p className="text-xs text-[var(--text-muted)]">Have a project in mind or want to collaborate? Drop me a note below.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-3 p-2.5 rounded-xl border bg-[var(--bg)] border-[var(--border)] shadow-sm group hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 transition-colors">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#222222]/5 dark:bg-[#f4f4f5]/10 border border-[#222222]/10 dark:border-[#f4f4f5]/20 text-[#222222] dark:text-[#f4f4f5] shadow-xs group-hover:scale-105 transition-transform">
                      <Mail className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div className="truncate flex-1 min-w-0">
                      <p className="text-[9px] uppercase font-mono text-[var(--text-faint)] font-bold tracking-wider">Email</p>
                      <a href={`mailto:${safeContact.email}`} className="text-xs font-semibold truncate block transition text-[var(--text)] hover:text-[#222222] dark:hover:text-[#f4f4f5]">
                        {safeContact.email}
                      </a>
                    </div>
                    <CopyEmail email={safeContact.email} />
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-xl border bg-[var(--bg)] border-[var(--border)] shadow-sm group hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 transition-colors">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#222222]/5 dark:bg-[#f4f4f5]/10 border border-[#222222]/10 dark:border-[#f4f4f5]/20 text-[#222222] dark:text-[#f4f4f5] shadow-xs group-hover:scale-105 transition-transform">
                      <MapPin className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div className="truncate flex-1 min-w-0">
                      <p className="text-[9px] uppercase font-mono text-[var(--text-faint)] font-bold tracking-wider">Location</p>
                      <p className="text-xs font-semibold text-[var(--text)] truncate">{safeContact.location}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-[var(--border)]">
                  <ContactForm />
                </div>
              </div>

              {/* Right: Map Embed Component (Hidden on mobile via `hidden lg:flex`, 6 cols on desktop) */}
              <div className="hidden lg:flex lg:col-span-6 lg:w-[95%] lg:ml-auto relative rounded-2xl overflow-hidden border transition-all duration-300 group min-h-[240px] sm:min-h-[260px] border-[var(--border)] hover:border-[#222222]/40 dark:hover:border-[#f4f4f5]/40 shadow-lg bg-[var(--bg-card)] flex-col justify-between">
                <MapEmbed location={safeContact.location} />

                <div className="relative z-10 p-3 sm:p-4 pointer-events-none flex justify-between items-start">
                  <div className="bg-[var(--bg-card)]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[var(--border)] shadow-md flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#222222] dark:text-[#f4f4f5] shrink-0" />
                    <div>
                      <h3 className="text-xs font-bold text-[var(--text)]">Based In</h3>
                      <p className="text-[10px] text-[var(--text-muted)]">{safeContact.location}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl backdrop-blur-md text-[10px] font-mono font-semibold text-[#222222] dark:text-[#f4f4f5] bg-[var(--bg-card)]/90 border border-[var(--border)] shadow-md">
                    Ethiopia
                  </span>
                </div>

                <div className="relative z-10 p-3 sm:p-4 pointer-events-none mt-auto">
                  <div className="inline-flex backdrop-blur-md items-center gap-2 shadow-md px-3 py-1.5 rounded-xl bg-[var(--bg-card)]/90 border border-[var(--border)]">
                    <span className="w-2 h-2 rounded-full bg-[#222222] dark:bg-[#f4f4f5] animate-pulse"></span>
                    <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-[var(--text)]">ASTU Region — Open for Roles</span>
                  </div>
                </div>
              </div>

            </div>
          </section>
        </RevealOnScroll>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t transition-colors duration-300 border-[var(--border)]/60 pb-20 sm:pb-24">
        <div className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="font-extrabold text-sm sm:text-base tracking-wider text-[#222222] dark:text-[#f4f4f5] whitespace-nowrap">
              EYOSIYAS<span className="text-[#222222] dark:text-[#f4f4f5]">.</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--text-faint)] text-xs">|</span>
            <span className="hidden sm:inline text-xs sm:text-sm font-mono text-[var(--text-muted)] whitespace-nowrap">
              Full-Stack Dev · ASTU
            </span>
            <span aria-hidden="true" className="text-[var(--text-faint)] text-xs">|</span>
            <span className="text-xs sm:text-sm text-[var(--text-muted)] whitespace-nowrap">
              © 2026
            </span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[#222222] dark:hover:text-[#f4f4f5] transition-colors whitespace-nowrap shrink-0"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}