import React from 'react';
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Download,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { parseJsonArray } from '@/lib/utils';
import type { ExperienceItem, SiteSettingsData } from '@/types';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
  settings?: SiteSettingsData;
}

export default function ExperienceTimeline({ experience, settings }: ExperienceTimelineProps) {
  return (
    <section
      id="experience"
      className="section-shell px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <SectionHeading
        eyebrow="Background"
        title="Experience & Education"
        description="Industry internships, hands-on engineering experience, and a strong academic foundation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Timeline */}
        <div className="lg:col-span-8">
          {experience.length === 0 ? (
            <div className="card-premium p-8 text-sm text-ink-muted text-center">
              Experience entries will appear here soon.
            </div>
          ) : (
            <div className="relative space-y-6 before:absolute before:left-[7px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-accent before:via-hairline before:to-transparent">
              {experience.map((item, idx) => {
                const bullets = parseJsonArray<string>(item.achievements);

                return (
                  <MotionWrapper key={item.id} delay={idx * 0.06}>
                    <div className="relative pl-8 sm:pl-10">
                      <span
                        className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-canvas shadow-[0_0_0_4px_var(--accent-soft)]"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                      </span>

                      <article className="card-premium card-premium-hover p-6 sm:p-7">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                          <div className="flex items-start gap-3.5">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-md">
                              <Briefcase className="w-4 h-4" />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-semibold tracking-tight text-ink leading-snug">
                                {item.role}
                              </h3>
                              <p className="text-sm font-medium text-ink-secondary mt-0.5">
                                {item.company}
                              </p>
                              {item.location && (
                                <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                                  <MapPin className="w-3 h-3" />
                                  {item.location}
                                </p>
                              )}
                            </div>
                          </div>

                          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent whitespace-nowrap">
                            {item.isCurrent && (
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                            )}
                            {item.startDate} — {item.isCurrent ? 'Present' : item.endDate || 'Completed'}
                          </span>
                        </div>

                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {item.description}
                        </p>

                        {bullets.length > 0 && (
                          <ul className="space-y-2.5 pt-5 mt-5 border-t border-hairline">
                            {bullets.map((b, i) => (
                              <li
                                key={i}
                                className="text-sm text-ink-muted leading-relaxed flex items-start gap-2.5"
                              >
                                <span
                                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </div>
                  </MotionWrapper>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <MotionWrapper delay={0.08}>
            <div className="card-premium p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-2 to-accent text-white shadow-md">
                  <GraduationCap className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink">Education</h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Academic foundation
                  </p>
                </div>
              </div>

              <h4 className="font-display text-base font-semibold text-ink leading-snug">
                B.Tech — Information Technology
              </h4>
              <p className="mt-1 text-sm text-ink-secondary">
                St. Martin&apos;s Engineering College, Hyderabad
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas/60 px-3.5 py-2.5 text-xs font-mono">
                <span className="text-ink-muted">2023 – 2027</span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">
                  CGPA 8.4
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-hairline grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                    Class XII
                  </p>
                  <p className="font-display text-base font-semibold text-ink">94%</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                    Class X (SSC)
                  </p>
                  <p className="font-display text-base font-semibold text-ink">GPA 10</p>
                </div>
              </div>
            </div>
          </MotionWrapper>

          <MotionWrapper delay={0.12}>
            <div className="card-premium p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                At a Glance
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-ink">Location</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {settings?.location || 'Hyderabad, Telangana, India'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-ink">Availability</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Open to data engineering &amp; software roles
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {settings?.resumeUrl && (
            <MotionWrapper delay={0.16}>
              <div className="relative overflow-hidden rounded-[22px] border border-hairline bg-gradient-to-br from-accent/15 via-accent-2/10 to-accent-3/10 p-6">
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative">
                  <h3 className="font-display text-base font-semibold text-ink">
                    Want the full picture?
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                    Download my resume for a complete overview of experience, projects, and certifications.
                  </p>
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-4 w-full"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>
            </MotionWrapper>
          )}
        </div>
      </div>
    </section>
  );
}
