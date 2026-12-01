'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { ExperienceItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  const achievements = [
    {
      title: "QUANTANOVA V1 2025 National Hackathon",
      desc: "Selected among 2000+ participants nationwide for the 24-hour rapid prototyping and AI hackathon.",
      tag: "Hackathon Finalist"
    },
    {
      title: "ICCIASH 2024 Research Presentation",
      desc: "Authored and presented original research paper on 'AI in Education and Teaching'.",
      tag: "Research Paper"
    },
    {
      title: "200+ LeetCode DSA Solutions",
      desc: "Solved over 200 algorithmic challenges with optimized time/space complexity.",
      tag: "Problem Solving"
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          <span>CAREER & ACADEMICS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Experience & Education
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          My professional internship journey, academic foundation in Information Technology, and competitive highlights.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Experience & Education Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Timeline</span>
          </h3>

          {experience.map((item, idx) => {
            const achievementsList = parseJsonArray<string>(item.achievements);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-clean p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h4>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium font-mono">
                    {item.startDate} — {item.endDate || (item.isCurrent ? 'Present' : '')}
                  </span>
                </div>

                <div className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-2">
                  <span>{item.company}</span>
                  {item.location && (
                    <>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {item.location}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {achievementsList.length > 0 && (
                  <ul className="space-y-1.5 pt-3 border-t border-slate-200/80 dark:border-white/10">
                    {achievementsList.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Honors & Highlights Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Key Achievements</span>
          </h3>

          <div className="space-y-4">
            {achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="card-clean p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px] font-semibold">
                    {ach.tag}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                  {ach.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ach.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
