import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import MotionWrapper from '@/components/ui/MotionWrapper';
import type { SkillItem } from '@/types';

interface SkillsRadarProps {
  skills: SkillItem[];
}

export default function SkillsRadar({ skills }: SkillsRadarProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <SectionHeading
        eyebrow="Capabilities"
        title="Technical Skills"
        description="Core languages, data engineering tools, cloud platforms, and full-stack frameworks."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category, idx) => {
          const catSkills = skills.filter((s) => s.category === category);

          return (
            <MotionWrapper key={category} delay={idx * 0.05}>
              <div className="card-clean p-6 sm:p-8 h-full">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted font-medium pb-4 mb-5 border-b border-hairline">
                  {category}
                </h3>

                <div className="space-y-4">
                  {catSkills.map((skill) => (
                    <div key={skill.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-ink">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-muted">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-surface-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-500"
                          style={{ width: `${Math.min(Math.max(skill.proficiency, 0), 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </MotionWrapper>
          );
        })}
      </div>
    </section>
  );
}
