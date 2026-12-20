'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  FileText,
  MapPin,
  Cloud,
  Code2,
} from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import MotionWrapper from '@/components/ui/MotionWrapper';
import type { HeroSectionData, SiteSettingsData } from '@/types';

export interface HeroStats {
  projects: number;
  certifications: number;
  experience: number;
  cgpa: number;
}

interface HeroSectionProps {
  data: HeroSectionData;
  settings: SiteSettingsData;
  stats?: HeroStats;
  skills?: string[];
}

const DEFAULT_STATS: HeroStats = {
  projects: 5,
  certifications: 10,
  experience: 2,
  cgpa: 8.4,
};

const DEFAULT_TECH = [
  'Python',
  'SQL',
  'Google Cloud',
  'Machine Learning',
  'React.js',
  'Next.js',
  'Power BI',
  'FastAPI',
  'Django',
  'TypeScript',
];

function AnimatedNumber({
  value,
  decimals = 0,
}: {
  value: number;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1100;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
    </span>
  );
}

export default function HeroSection({ data, settings, stats, skills }: HeroSectionProps) {
  const heroStats = stats ?? DEFAULT_STATS;
  const techList = skills && skills.length > 0 ? skills : DEFAULT_TECH;
  const stackOrder: Array<[string, string]> = [
    ['Python', 'Python'],
    ['SQL', 'SQL'],
    ['Java', 'Java'],
    ['C', 'C'],
    ['JavaScript', 'JavaScript'],
    ['Google Cloud Platform (GCP)', 'Google Cloud'],
    ['Git & GitHub', 'Git & GitHub'],
    ['MySQL', 'MySQL'],
  ];
  const curatedStack = stackOrder
    .filter(([skill]) => techList.includes(skill))
    .map(([, label]) => label)
    .slice(0, 6);
  const coreStack = curatedStack.length > 0 ? curatedStack : techList.slice(0, 6);

  const nameParts = settings.authorName.trim().split(/\s+/).filter(Boolean);

  const initials = settings.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const statItems = [
    { value: heroStats.projects, decimals: 0, label: 'Projects Shipped' },
    { value: heroStats.certifications, decimals: 0, label: 'Certifications' },
    { value: heroStats.experience, decimals: 0, label: 'Internships' },
    { value: heroStats.cgpa, decimals: 1, label: 'CGPA' },
  ];

  return (
    <section id="hero" className="relative overflow-hidden border-b border-hairline">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
      </div>

      <div className="relative max-w-editorial mx-auto px-6 pt-14 pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left: content */}
          <div className="lg:col-span-7">
            <MotionWrapper>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-7">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                  {data.badge}
                </span>
                {settings.location && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                    <MapPin className="w-3.5 h-3.5" />
                    {settings.location}
                  </span>
                )}
              </div>
            </MotionWrapper>

            <MotionWrapper delay={0.05}>
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[1.04] mb-6 text-4xl sm:text-5xl md:text-6xl xl:text-[4.15rem] text-ink">
                <span className="block">{nameParts[0]}</span>
                {nameParts.length > 1 && (
                  <span className="block">{nameParts.slice(1).join(' ')}</span>
                )}
              </h1>
            </MotionWrapper>

            <MotionWrapper delay={0.1}>
              <p className="font-display text-xl sm:text-2xl lg:text-[1.6rem] font-medium text-ink-secondary leading-snug tracking-[-0.02em] max-w-2xl mb-5">
                {data.headline}
              </p>
            </MotionWrapper>

            <MotionWrapper delay={0.15}>
              <p className="text-base md:text-[1.05rem] text-ink-muted leading-relaxed max-w-2xl mb-9">
                {data.subtext}
              </p>
            </MotionWrapper>

            <MotionWrapper delay={0.2}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={data.primaryCtaLink || '#projects'}
                  className="btn btn-primary px-5 py-3 text-sm"
                >
                  <span>{data.primaryCtaText || 'Explore Projects'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={data.secondaryCtaLink || '#contact'}
                  className="btn btn-secondary px-5 py-3 text-sm"
                >
                  <span>{data.secondaryCtaText || 'Get in Touch'}</span>
                </Link>

                <div className="flex items-center gap-2 sm:ml-1">
                  {settings.githubUrl && (
                    <a
                      href={settings.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-transparent text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {settings.linkedinUrl && (
                    <a
                      href={settings.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-transparent text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {settings.resumeUrl && (
                    <a
                      href={settings.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download Resume"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-transparent text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                    >
                      <FileText className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </MotionWrapper>

            <MotionWrapper delay={0.25}>
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 sm:divide-x sm:divide-hairline">
                {statItems.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`sm:px-5 ${idx === 0 ? 'sm:pl-0' : ''} ${idx === statItems.length - 1 ? 'sm:pr-0' : ''}`}
                  >
                    <p className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-ink leading-none">
                      <AnimatedNumber value={item.value} decimals={item.decimals} />
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </MotionWrapper>
          </div>

          {/* Right: profile composition */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <MotionWrapper delay={0.15} className="relative w-full max-w-[380px]">
              <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-6 pt-12 pb-12 shadow-[var(--shadow-card)]">
                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <div className="relative">
                      <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl border border-hairline bg-surface-secondary font-display text-2xl font-bold text-ink">
                        {initials}
                      </div>
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface bg-emerald-500">
                        <span className="h-2 w-2 rounded-full bg-white" />
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Open to work
                    </span>
                  </div>

                  <div className="mt-5">
                    <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                      {settings.authorName}
                    </h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                      {settings.authorTitle}
                    </p>
                  </div>

                  <div className="my-5 h-px bg-hairline" />

                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-3">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {coreStack.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-hairline bg-surface-secondary/70 px-2.5 py-1 text-[11px] font-mono text-ink-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="my-5 h-px bg-hairline" />

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                        Certified
                      </p>
                      <p className="font-medium text-ink leading-snug">
                        Google Cloud
                        <br />
                        Professional Data Engineer
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                        Based in
                      </p>
                      <p className="font-medium text-ink leading-snug">
                        Hyderabad,
                        <br />
                        India
                      </p>
                    </div>
                  </div>

                  <Link
                    href="#contact"
                    className="group mt-6 flex w-full items-center justify-between rounded-lg border border-hairline bg-surface-secondary/60 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-hairline-strong"
                  >
                    <span>Let&apos;s work together</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Floating badges — positioned over the card's top/bottom padding only */}
              <div className="hidden sm:flex absolute -top-5 right-2 lg:-right-5 z-10 items-center gap-3 rounded-xl border border-hairline bg-surface px-3.5 py-3 shadow-[var(--shadow-card-hover)]">
                <span className="icon-chip h-9 w-9">
                  <Cloud className="w-4 h-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-ink whitespace-nowrap">Google Cloud Certified</span>
                  <span className="block text-[10px] font-mono text-ink-muted whitespace-nowrap">Professional Data Engineer</span>
                </span>
              </div>

              <div className="hidden sm:flex absolute -bottom-6 left-2 lg:-left-6 z-10 items-center gap-3 rounded-xl border border-hairline bg-surface px-3.5 py-3 shadow-[var(--shadow-card-hover)]">
                <span className="icon-chip h-9 w-9">
                  <Code2 className="w-4 h-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-ink whitespace-nowrap">
                    {heroStats.projects}+ Projects Shipped
                  </span>
                  <span className="block text-[10px] font-mono text-ink-muted whitespace-nowrap">AI · Data · Full-Stack</span>
                </span>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative border-t border-hairline bg-surface/40 py-4 overflow-hidden">
        <div className="marquee-track mask-x flex w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {techList.map((tech) => (
                <span
                  key={`${dup}-${tech}`}
                  className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted whitespace-nowrap"
                >
                  <span>{tech}</span>
                  <span className="h-1 w-1 rounded-full bg-ink-muted/50" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
