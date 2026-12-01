import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { parseJsonArray } from '@/lib/utils';
import type { SiteSettingsData } from '@/types';

interface AboutSectionProps {
  settings: SiteSettingsData;
}

export default function AboutSection({ settings }: AboutSectionProps) {
  const highlights = parseJsonArray<string>(settings.aboutHighlights, [
    'Google Cloud Certified Professional Data Engineer',
    '200+ algorithmic problems solved on LeetCode',
    'ICCIASH 2024 research presenter on AI in Education',
    'QUANTANOVA V1 2025 national hackathon finalist',
  ]);

  return (
    <section
      id="about"
      className="py-24 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="About Me"
            title={
              settings.aboutHeadline ||
              'Engineering reliable data pipelines and full-stack AI systems.'
            }
            className="mb-6"
          />
          <p className="text-base text-ink-secondary leading-relaxed whitespace-pre-line">
            {settings.aboutBio ||
              "I am a B.Tech Information Technology student at St. Martin's Engineering College (CGPA: 8.4) and a Google Cloud Certified Professional Data Engineer. My work bridges scalable data engineering, applied machine learning, and clean full-stack web architecture."}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="card-clean p-6 sm:p-8 space-y-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted font-medium">
              Key Highlights
            </h3>
            <ul className="space-y-3.5">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-ink-secondary">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-hairline grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-mono text-ink-muted uppercase tracking-wider mb-1">
                  Focus
                </p>
                <p className="font-medium text-ink">Data &amp; AI Systems</p>
              </div>
              <div>
                <p className="font-mono text-ink-muted uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="font-medium text-ink">{settings.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
