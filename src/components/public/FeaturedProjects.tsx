'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { ProjectItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';

interface FeaturedProjectsProps {
  projects: ProjectItem[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const featured = projects.filter((p) => p.isFeatured);
  if (featured.length === 0) return null;

  return (
    <section className="relative py-40 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-28">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-blue-600 dark:text-blue-400 text-xs font-mono mb-4 border border-blue-500/25 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>FLAGSHIP ARCHITECTURES</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-apple"
        >
          Engineered for Impact.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed"
        >
          End-to-end architectures combining high-throughput backends, WebAssembly compilers, and spatial UI engines.
        </motion.p>
      </div>

      {/* Sticky Stacked Project Cards */}
      <div className="space-y-36">
        {featured.map((project, index) => {
          const techList = parseJsonArray<string>(project.techStack);
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-28 glass-panel rounded-[32px] p-8 md:p-14 shadow-2xl overflow-hidden group transition-all duration-500 hover:border-blue-500/40"
              style={{
                top: `${96 + index * 24}px`,
              }}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-14 items-center ${isEven ? '' : 'lg:grid-flow-dense'}`}>
                {/* Media Preview (7 cols) */}
                <div className={`lg:col-span-7 ${isEven ? '' : 'lg:col-start-6'}`}>
                  <div
                    className="relative aspect-video rounded-[24px] overflow-hidden bg-black/40 border border-neutral-200/60 dark:border-white/10 shadow-2xl group/media"
                    data-cursor="view"
                  >
                    {project.coverMediaType === 'video' ? (
                      <video
                        src={project.coverMediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/media:scale-[1.03]"
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <Image
                          src={project.coverMediaUrl}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover/media:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 750px"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Details (5 cols) */}
                <div className={`lg:col-span-5 flex flex-col justify-center ${isEven ? '' : 'lg:col-start-1'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold tracking-wider uppercase">
                      {project.category}
                    </span>
                    <span className="text-neutral-400">•</span>
                    <span className="text-neutral-500 text-xs font-mono font-bold">CASE STUDY 0{index + 1}</span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  {project.subtitle && (
                    <p className="text-blue-700 dark:text-blue-300 text-sm md:text-base font-medium mb-4">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {techList.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10 text-neutral-800 dark:text-neutral-300 text-xs font-medium backdrop-blur-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 pt-4 border-t border-neutral-200/60 dark:border-white/10">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all duration-300 shadow-xl shadow-blue-500/25 hover:scale-[1.02]"
                      >
                        <span>Experience Live</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-black/5 dark:hover:bg-white/10 text-neutral-800 dark:text-neutral-300 text-xs font-semibold transition-all duration-300 hover:scale-[1.02]"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
