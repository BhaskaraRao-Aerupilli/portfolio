import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Lightbulb,
  Target,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { parseJsonArray } from '@/lib/utils';
import type { GalleryMediaItem, ProjectItem } from '@/types';

interface ProjectDetailViewProps {
  project: ProjectItem;
  isPreview?: boolean;
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent font-medium mb-3">
      {index} / {children}
    </p>
  );
}

export default function ProjectDetailView({
  project,
  isPreview = false,
}: ProjectDetailViewProps) {
  const techStack = parseJsonArray<string>(project.techStack);
  const features = parseJsonArray<string>(project.features);
  const gallery = parseJsonArray<GalleryMediaItem>(project.galleryMedia);

  return (
    <article className="relative overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px]" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b" />
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 h-[440px] w-[860px] max-w-[130vw] rounded-full bg-gradient-to-r from-accent/20 via-accent-2/15 to-accent-3/15 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-10 md:py-16">
        {isPreview && (
          <div className="mb-8 px-4 py-3 rounded-xl border border-accent/30 bg-accent-soft text-xs font-mono text-accent flex items-center justify-between gap-4">
            <span>DRAFT PREVIEW — Visible only to authenticated administrators.</span>
            <Link href="/admin/projects" className="underline font-medium whitespace-nowrap">
              Back to Admin
            </Link>
          </div>
        )}

        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Selected Projects</span>
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="eyebrow-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2" aria-hidden="true" />
              {project.category}
            </span>
            {project.status === 'DRAFT' && <Badge variant="outline">Draft</Badge>}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.035em] text-ink leading-[1.06] mb-5 text-balance">
            {project.title}
          </h1>

          {project.subtitle && (
            <p className="text-lg sm:text-xl text-ink-secondary leading-relaxed max-w-3xl mb-7">
              {project.subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 mb-7">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-5 py-2.5"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary px-5 py-2.5"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          {techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech) => (
                <Badge key={tech} className="px-3 py-1.5 text-[11px]">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </header>

        {/* Cover */}
        <MotionWrapper>
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-surface-secondary border border-hairline mb-16 shadow-[0_40px_90px_-40px_rgba(20,30,80,0.55)]">
            {project.coverMediaType === 'video' ? (
              <video
                src={project.coverMediaUrl}
                controls
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                src={project.coverMediaUrl}
                alt={project.title}
                fill
                priority
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            )}
          </div>
        </MotionWrapper>

        {/* Case Study Content */}
        <div className="space-y-14">
          {/* 01 — Overview */}
          <section>
            <SectionLabel index="01">Project Overview</SectionLabel>
            <p className="text-base md:text-[1.05rem] text-ink-secondary leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </section>

          {/* 02 — Problem & Solution */}
          {(project.problemStatement || project.solution) && (
            <section>
              <SectionLabel index="02">Problem &amp; Solution</SectionLabel>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.problemStatement && (
                  <div className="card-premium p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-2 to-accent text-white shadow-md">
                        <Target className="w-4 h-4" />
                      </span>
                      <h2 className="font-display text-base font-semibold text-ink">
                        Problem Statement
                      </h2>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="card-premium p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-3 text-white shadow-md">
                        <Lightbulb className="w-4 h-4" />
                      </span>
                      <h2 className="font-display text-base font-semibold text-ink">
                        Solution
                      </h2>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 03 — Architecture */}
          {project.architecture && (
            <section>
              <SectionLabel index="03">System Architecture</SectionLabel>
              <div className="card-premium p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-md">
                    <Layers className="w-4 h-4" />
                  </span>
                  <h2 className="font-display text-base font-semibold text-ink">
                    How it works
                  </h2>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
                  {project.architecture}
                </p>
              </div>
            </section>
          )}

          {/* 04 — Key Features */}
          {features.length > 0 && (
            <section>
              <SectionLabel index="04">Key Features</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feat, i) => (
                  <div
                    key={i}
                    className="card-premium p-4 flex items-start gap-3 text-sm text-ink-secondary"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 05 — Gallery */}
          {gallery.length > 0 && (
            <section>
              <SectionLabel index="05">Screenshots &amp; Demo</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {gallery.map((item, idx) => (
                  <figure key={idx} className="card-premium overflow-hidden flex flex-col">
                    <div className="relative aspect-[16/10] w-full bg-surface-secondary">
                      {item.type === 'video' ? (
                        <video src={item.url} controls className="w-full h-full object-cover" />
                      ) : (
                        <Image
                          src={item.url}
                          alt={item.caption || `${project.title} screenshot ${idx + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 460px"
                        />
                      )}
                    </div>
                    {item.caption && (
                      <figcaption className="px-4 py-3 text-xs text-ink-muted border-t border-hairline">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* 06 — Challenges & Contribution */}
          {(project.challenges || project.contribution) && (
            <section>
              <SectionLabel index="06">Engineering Notes</SectionLabel>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.challenges && (
                  <div className="card-premium p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-3 to-accent-2 text-white shadow-md">
                        <AlertTriangle className="w-4 h-4" />
                      </span>
                      <h2 className="font-display text-base font-semibold text-ink">
                        Challenges
                      </h2>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.challenges}
                    </p>
                  </div>
                )}

                {project.contribution && (
                  <div className="card-premium p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-2 to-accent text-white shadow-md">
                        <UserCheck className="w-4 h-4" />
                      </span>
                      <h2 className="font-display text-base font-semibold text-ink">
                        Individual Contribution
                      </h2>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* CTA */}
        <MotionWrapper>
          <div className="mt-16 relative overflow-hidden rounded-3xl border border-hairline bg-gradient-to-br from-accent/15 via-accent-2/10 to-accent-3/10 p-8 sm:p-10 text-center">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-accent/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-3">
                Next Step
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">
                Interested in working together?
              </h2>
              <p className="text-sm text-ink-secondary max-w-lg mx-auto mb-7 leading-relaxed">
                I&apos;m open to data engineering and software roles, as well as technical collaborations.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/#contact" className="btn btn-primary px-6 py-3">
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/#projects" className="btn btn-secondary px-6 py-3">
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </article>
  );
}
