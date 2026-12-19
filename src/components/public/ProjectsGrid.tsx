'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink, Sparkles, FolderOpen } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { parseJsonArray } from '@/lib/utils';
import type { ProjectItem } from '@/types';

interface ProjectsGridProps {
  projects: ProjectItem[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="section-shell px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Production-oriented AI agents, full-stack platforms, and machine learning systems — built end to end."
          className="mb-0"
        />

        <div className="flex items-center flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-all duration-200 ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-accent to-accent-2 text-white shadow-[0_8px_20px_-8px_rgba(79,107,255,0.75)]'
                    : 'border-hairline bg-surface/70 text-ink-secondary hover:border-[color:var(--accent)] hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="card-premium p-12 text-center">
          <FolderOpen className="w-8 h-8 text-ink-muted mx-auto mb-3" />
          <p className="text-sm text-ink-secondary">No published projects in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => {
            const techList = parseJsonArray<string>(project.techStack);
            const isLead = idx === 0 && selectedCategory === 'All';
            const visibleTech = techList.slice(0, isLead ? 6 : 4);
            const remainingTech = techList.length - visibleTech.length;

            return (
              <MotionWrapper
                key={project.id}
                delay={idx * 0.05}
                className={isLead ? 'lg:col-span-2' : ''}
              >
                <article
                  className={`card-premium card-premium-hover overflow-hidden flex flex-col h-full group ${
                    isLead ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View case study: ${project.title}`}
                    className={`relative block overflow-hidden bg-surface-secondary aspect-[16/10] ${
                      isLead ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <Image
                      src={project.coverMediaUrl}
                      alt={project.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      sizes={
                        isLead
                          ? '(max-width: 1024px) 100vw, 58vw'
                          : '(max-width: 768px) 100vw, 50vw'
                      }
                    />
                    <span
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/5 pointer-events-none"
                      aria-hidden="true"
                    />

                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {project.isFeatured && (
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </Link>

                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                      isLead ? 'lg:col-span-5 lg:p-8' : ''
                    }`}
                  >
                    <div>
                      <Link href={`/projects/${project.slug}`}>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink group-hover:text-accent transition-colors mb-2">
                          {project.title}
                        </h3>
                      </Link>

                      {project.subtitle && (
                        <p className="text-sm text-ink-secondary font-medium leading-relaxed mb-3">
                          {project.subtitle}
                        </p>
                      )}

                      <p className="text-sm text-ink-muted leading-relaxed mb-6 line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {visibleTech.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                        {remainingTech > 0 && (
                          <Badge variant="outline">+{remainingTech}</Badge>
                        )}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-hairline flex items-center justify-between gap-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-muted hover:text-ink hover:border-[color:var(--accent)] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink-muted hover:text-ink hover:border-[color:var(--accent)] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </MotionWrapper>
            );
          })}
        </div>
      )}
    </section>
  );
}
