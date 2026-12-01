'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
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
      className="py-24 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Production-oriented AI agents, full-stack web platforms, and machine learning systems."
          className="mb-0"
        />

        <div className="flex items-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-ink text-canvas'
                  : 'bg-surface border border-hairline text-ink-secondary hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="card-clean p-12 text-center text-sm text-ink-muted">
          No published projects in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => {
            const techList = parseJsonArray<string>(project.techStack);
            const isLead = idx === 0 && selectedCategory === 'All';

            return (
              <MotionWrapper
                key={project.id}
                delay={idx * 0.04}
                className={isLead ? 'md:col-span-2' : ''}
              >
                <article
                  className={`card-clean overflow-hidden flex flex-col h-full group ${
                    isLead ? 'md:grid md:grid-cols-12' : ''
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`relative block overflow-hidden bg-surface-secondary ${
                      isLead
                        ? 'md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[320px]'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <Image
                      src={project.coverMediaUrl}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes={isLead ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 540px'}
                    />
                  </Link>

                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between flex-1 ${
                      isLead ? 'md:col-span-6' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant="accent">{project.category}</Badge>
                        {project.isFeatured && (
                          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                            Featured
                          </span>
                        )}
                      </div>

                      <Link href={`/projects/${project.slug}`}>
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors mb-2">
                          {project.title}
                        </h3>
                      </Link>

                      {project.subtitle && (
                        <p className="text-sm text-ink-secondary font-medium mb-3">
                          {project.subtitle}
                        </p>
                      )}

                      <p className="text-sm text-ink-muted leading-relaxed mb-6 line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {techList.slice(0, 6).map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="text-ink-muted hover:text-ink transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="text-ink-muted hover:text-ink transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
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
