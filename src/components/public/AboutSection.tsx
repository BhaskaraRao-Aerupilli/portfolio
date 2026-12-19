import React from 'react';
import {
  CheckCircle2,
  Database,
  Cpu,
  Layers,
  GraduationCap,
  MapPin,
  Github,
  Linkedin,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { parseJsonArray } from '@/lib/utils';
import type { SiteSettingsData } from '@/types';

interface AboutSectionProps {
  settings: SiteSettingsData;
}

const FOCUS_AREAS = [
  {
    title: 'Data Engineering',
    description: 'SQL pipelines, ETL workflows & cloud data architecture',
    icon: Database,
    gradient: 'from-accent to-accent-3',
  },
  {
    title: 'Machine Learning & AI',
    description: 'LLM agents, recommendation systems & applied ML',
    icon: Cpu,
    gradient: 'from-accent-2 to-accent',
  },
  {
    title: 'Full-Stack Engineering',
    description: 'Django, MERN & Next.js production applications',
    icon: Layers,
    gradient: 'from-accent-3 to-accent-2',
  },
];

export default function AboutSection({ settings }: AboutSectionProps) {
  const highlights = parseJsonArray<string>(settings.aboutHighlights, [
    'Google Cloud Certified Professional Data Engineer',
    '200+ algorithmic problems solved on LeetCode',
    'ICCIASH 2024 research presenter on AI in Education',
    'QUANTANOVA V1 2025 national hackathon finalist',
  ]);

  const initials = settings.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <section
      id="about"
      className="section-shell px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: narrative + highlights */}
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="About Me"
            title={
              settings.aboutHeadline ||
              'Engineering reliable data pipelines and full-stack AI systems.'
            }
            className="mb-6"
          />
          <p className="text-base md:text-[1.05rem] text-ink-secondary leading-relaxed whitespace-pre-line mb-9">
            {settings.aboutBio ||
              "I am a B.Tech Information Technology student at St. Martin's Engineering College (CGPA: 8.4) and a Google Cloud Certified Professional Data Engineer. My work bridges scalable data engineering, applied machine learning, and clean full-stack web architecture."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {highlights.map((item, idx) => (
              <MotionWrapper key={idx} delay={idx * 0.04}>
                <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-surface/60 p-4 h-full backdrop-blur-sm">
                  <CheckCircle2 className="w-[18px] h-[18px] text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-ink-secondary leading-relaxed">{item}</span>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>

        {/* Right: bento stack */}
        <div className="lg:col-span-5 space-y-5">
          <MotionWrapper delay={0.05}>
            <div className="card-premium p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-accent via-[#6657ff] to-accent-2 p-[2px]">
                  <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-surface font-display text-lg font-bold text-ink">
                    {initials}
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold tracking-tight text-ink truncate">
                    {settings.authorName}
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                    {settings.authorTitle}
                  </p>
                </div>
              </div>

              <div className="my-5 h-px bg-hairline" />

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                    <MapPin className="w-3 h-3" />
                    Location
                  </p>
                  <p className="font-medium text-ink leading-snug">{settings.location}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                    Focus
                  </p>
                  <p className="font-medium text-ink leading-snug">Data &amp; AI Systems</p>
                </div>
              </div>

              {(settings.githubUrl || settings.linkedinUrl) && (
                <>
                  <div className="my-5 h-px bg-hairline" />
                  <div className="flex items-center gap-2">
                    {settings.githubUrl && (
                      <a
                        href={settings.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary flex-1 px-3 py-2 text-xs"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {settings.linkedinUrl && (
                      <a
                        href={settings.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary flex-1 px-3 py-2 text-xs"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.1}>
            <div className="card-premium p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-5">
                What I Focus On
              </p>
              <div className="space-y-4">
                {FOCUS_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div key={area.title} className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${area.gradient} text-white shadow-md`}
                      >
                        <Icon className="w-[18px] h-[18px]" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ink">{area.title}</p>
                        <p className="text-xs text-ink-muted leading-relaxed">{area.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.15}>
            <div className="card-premium p-6 flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-md">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">
                  B.Tech — Information Technology
                </p>
                <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                  St. Martin&apos;s Engineering College · 2023 – 2027 · CGPA 8.4
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
