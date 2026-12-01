'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, FileText, MapPin } from 'lucide-react';
import MotionWrapper from '@/components/ui/MotionWrapper';
import Badge from '@/components/ui/Badge';
import type { HeroSectionData, SiteSettingsData } from '@/types';

interface HeroSectionProps {
  data: HeroSectionData;
  settings: SiteSettingsData;
}

export default function HeroSection({ data, settings }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="pt-20 pb-24 md:pt-28 md:pb-32 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="max-w-3xl">
        <MotionWrapper>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant="accent">{data.badge}</Badge>
            {settings.location && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                <MapPin className="w-3.5 h-3.5" />
                {settings.location}
              </span>
            )}
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.05}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-ink leading-[1.08] mb-6">
            {settings.authorName}
          </h1>
        </MotionWrapper>

        <MotionWrapper delay={0.1}>
          <p className="text-xl sm:text-2xl text-ink-secondary font-normal leading-snug tracking-[-0.015em] mb-5">
            {data.headline}
          </p>
        </MotionWrapper>

        <MotionWrapper delay={0.15}>
          <p className="text-base text-ink-muted leading-relaxed max-w-2xl mb-10">
            {data.subtext}
          </p>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={data.primaryCtaLink || '#projects'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <span>{data.primaryCtaText || 'View Selected Work'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={data.secondaryCtaLink || '#contact'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink text-sm font-medium transition-colors"
            >
              <span>{data.secondaryCtaText || 'Get in Touch'}</span>
            </Link>

            <div className="flex items-center gap-2 sm:ml-2">
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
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
                  className="p-2.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              )}
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
