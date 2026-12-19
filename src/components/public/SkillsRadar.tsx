import React from 'react';
import { Code2, BarChart3, Cloud, Cpu, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import MotionWrapper from '@/components/ui/MotionWrapper';
import type { SkillItem } from '@/types';

interface SkillsRadarProps {
  skills: SkillItem[];
}

const CATEGORY_META: Record<
  string,
  { icon: LucideIcon; gradient: string; blurb: string }
> = {
  'Programming Languages': {
    icon: Code2,
    gradient: 'from-accent to-accent-2',
    blurb: 'Core languages for software & data',
  },
  'Data Analytics & BI': {
    icon: BarChart3,
    gradient: 'from-accent-3 to-accent',
    blurb: 'Analysis, visualization & reporting',
  },
  'Cloud & Databases': {
    icon: Cloud,
    gradient: 'from-accent-2 to-accent-3',
    blurb: 'Cloud platforms & data stores',
  },
  'Core CS & Tools': {
    icon: Cpu,
    gradient: 'from-accent to-accent-3',
    blurb: 'Fundamentals & engineering workflow',
  },
};

function getLevel(proficiency: number) {
  if (proficiency >= 92) return { label: 'Advanced', bars: 3 };
  if (proficiency >= 88) return { label: 'Proficient', bars: 2 };
  return { label: 'Working', bars: 1 };
}

export default function SkillsRadar({ skills }: SkillsRadarProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section
      id="skills"
      className="section-shell px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <SectionHeading
        eyebrow="Capabilities"
        title="Skills & Expertise"
        description="Core languages, data platforms, cloud tooling, and engineering fundamentals — grouped by domain."
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {categories.map((category, idx) => {
          const catSkills = skills.filter((s) => s.category === category);
          const meta = CATEGORY_META[category] ?? {
            icon: Layers,
            gradient: 'from-accent to-accent-2',
            blurb: 'Tools & technologies',
          };
          const Icon = meta.icon;

          return (
            <MotionWrapper key={category} delay={idx * 0.05} className="h-full">
              <div className="card-premium card-premium-hover p-6 sm:p-7 h-full">
                <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-md`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                        {category}
                      </h3>
                      <p className="text-xs text-ink-muted leading-relaxed">{meta.blurb}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] text-ink-muted">
                    {catSkills.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {catSkills.map((skill) => {
                    const level = getLevel(skill.proficiency);
                    return (
                      <div
                        key={skill.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas/60 px-3.5 py-2.5 transition-colors hover:border-[color:var(--accent)]"
                      >
                        <span className="text-sm font-medium text-ink">{skill.name}</span>
                        <span className="flex shrink-0 items-center gap-2.5">
                          <span className="flex items-end gap-[3px]" aria-hidden="true">
                            {[0, 1, 2].map((i) => (
                              <span
                                key={i}
                                style={{ height: `${6 + i * 4}px` }}
                                className={`w-[3px] rounded-full ${
                                  i < level.bars
                                    ? 'bg-gradient-to-t from-accent to-accent-2'
                                    : 'bg-hairline'
                                }`}
                              />
                            ))}
                          </span>
                          <span className="w-[68px] text-right font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                            {level.label}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </MotionWrapper>
          );
        })}
      </div>
    </section>
  );
}
