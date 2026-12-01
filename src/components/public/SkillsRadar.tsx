'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Cloud, BarChart3, Database, GitBranch, Sparkles } from 'lucide-react';
import { SkillItem } from '@/types';

interface SkillsRadarProps {
  skills: SkillItem[];
}

export default function SkillsRadar({ skills }: SkillsRadarProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>TECHNICAL EXPERTISE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Skills & Technologies
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Comprehensive technical competencies across data engineering, programming, cloud infrastructure, and core algorithms.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, idx) => {
          const catSkills = skills.filter((s) => s.category === cat);

          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-clean p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-200/80 dark:border-white/10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {cat}
                </h3>
              </div>

              <div className="space-y-4">
                {catSkills.map((skill) => (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-800 dark:text-slate-200">{skill.name}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-1000"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
