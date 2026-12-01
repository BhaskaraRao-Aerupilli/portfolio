import React from 'react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { parseJsonArray } from '@/lib/utils';
import type { ExperienceItem } from '@/types';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <SectionHeading
        eyebrow="Background"
        title="Experience & Education"
        description="Industry internships, software engineering experience, and academic foundation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          {experience.map((item, idx) => {
            const bullets = parseJsonArray<string>(item.achievements);

            return (
              <MotionWrapper key={item.id} delay={idx * 0.05}>
                <article className="card-clean p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-accent shrink-0" />
                        <h3 className="text-lg font-semibold text-ink tracking-tight">
                          {item.role}
                        </h3>
                      </div>
                      <p className="text-sm font-medium text-ink-secondary">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:text-right">
                      <Badge variant={item.isCurrent ? 'accent' : 'default'}>
                        {item.startDate} — {item.isCurrent ? 'Present' : item.endDate || 'Completed'}
                      </Badge>
                    </div>
                  </div>

                  {item.location && (
                    <p className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted mb-4">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </p>
                  )}

                  <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {bullets.length > 0 && (
                    <ul className="space-y-2 pt-4 border-t border-hairline">
                      {bullets.map((b, i) => (
                        <li
                          key={i}
                          className="text-sm text-ink-muted leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </MotionWrapper>
            );
          })}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <MotionWrapper delay={0.1}>
            <div className="card-clean p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-4 h-4 text-accent" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted font-medium">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-base font-semibold text-ink">
                    B.Tech — Information Technology
                  </h4>
                  <p className="text-sm text-ink-secondary mt-0.5">
                    St. Martin&apos;s Engineering College, Hyderabad
                  </p>
                  <div className="flex items-center justify-between text-xs font-mono text-ink-muted mt-2">
                    <span>2023 – 2027</span>
                    <span className="text-ink font-medium">CGPA: 8.4</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="font-mono text-ink-muted mb-0.5">Class XII</p>
                    <p className="font-semibold text-ink">94%</p>
                  </div>
                  <div>
                    <p className="font-mono text-ink-muted mb-0.5">Class X (SSC)</p>
                    <p className="font-semibold text-ink">GPA: 10</p>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
