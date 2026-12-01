import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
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
import { parseJsonArray } from '@/lib/utils';
import type { GalleryMediaItem, ProjectItem } from '@/types';

interface ProjectDetailViewProps {
  project: ProjectItem;
  isPreview?: boolean;
}

export default function ProjectDetailView({
  project,
  isPreview = false,
}: ProjectDetailViewProps) {
  const techStack = parseJsonArray<string>(project.techStack);
  const features = parseJsonArray<string>(project.features);
  const gallery = parseJsonArray<GalleryMediaItem>(project.galleryMedia);

  return (
    <article className="max-w-4xl mx-auto px-6 py-12 md:py-20">
      {isPreview && (
        <div className="mb-8 px-4 py-3 rounded-xl border border-accent/30 bg-accent-soft text-xs font-mono text-accent flex items-center justify-between">
          <span>DRAFT PREVIEW — Visible only to authenticated administrators.</span>
          <Link href="/admin/projects" className="underline font-medium">
            Back to Admin
          </Link>
        </div>
      )}

      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Selected Projects</span>
      </Link>

      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <Badge variant="accent">{project.category}</Badge>
          {project.status === 'DRAFT' && <Badge variant="outline">Draft</Badge>}
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-ink leading-[1.1] mb-4">
          {project.title}
        </h1>

        {project.subtitle && (
          <p className="text-lg sm:text-xl text-ink-secondary leading-relaxed mb-6">
            {project.subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink text-canvas text-sm font-medium hover:opacity-90 transition-opacity"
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </header>

      {/* Primary Cover Screenshot / Video */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-surface-secondary border border-hairline mb-14 shadow-sm">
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
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        )}
      </div>

      {/* Case Study Content */}
      <div className="space-y-12">
        {/* 1. Project Overview */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
            01 / Project Overview
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </section>

        {/* 2. Problem & 3. Solution */}
        {(project.problemStatement || project.solution) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.problemStatement && (
              <section className="card-clean p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-ink font-semibold text-base">
                  <Target className="w-4 h-4 text-accent" />
                  <h2>Problem Statement</h2>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.problemStatement}
                </p>
              </section>
            )}

            {project.solution && (
              <section className="card-clean p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-ink font-semibold text-base">
                  <Lightbulb className="w-4 h-4 text-accent" />
                  <h2>Solution</h2>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}
          </div>
        )}

        {/* 4. Technology Stack */}
        {techStack.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
              02 / Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge key={tech} className="px-3 py-1.5 text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* 5. Architecture */}
        {project.architecture && (
          <section className="card-clean p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 text-ink font-semibold text-base">
              <Layers className="w-4 h-4 text-accent" />
              <h2>System Architecture</h2>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed whitespace-pre-line">
              {project.architecture}
            </p>
          </section>
        )}

        {/* 6. Key Features */}
        {features.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
              03 / Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className="card-clean p-4 flex items-start gap-3 text-sm text-ink-secondary"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. Screenshots Gallery */}
        {gallery.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
              04 / Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {gallery.map((item, idx) => (
                <figure
                  key={idx}
                  className="card-clean overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full bg-surface-secondary">
                    {item.type === 'video' ? (
                      <video
                        src={item.url}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.caption || `${project.title} screenshot ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 420px"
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

        {/* 8. Challenges & 9. Individual Contribution */}
        {(project.challenges || project.contribution) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.challenges && (
              <section className="card-clean p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-ink font-semibold text-base">
                  <AlertTriangle className="w-4 h-4 text-accent" />
                  <h2>Challenges</h2>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.challenges}
                </p>
              </section>
            )}

            {project.contribution && (
              <section className="card-clean p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-ink font-semibold text-base">
                  <UserCheck className="w-4 h-4 text-accent" />
                  <h2>Individual Contribution</h2>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.contribution}
                </p>
              </section>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
