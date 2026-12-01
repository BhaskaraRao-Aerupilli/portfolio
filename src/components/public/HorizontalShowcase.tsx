'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Layers, Sparkles, Code2 } from 'lucide-react';
import Image from 'next/image';
import { ProjectItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HorizontalShowcaseProps {
  projects: ProjectItem[];
}

export default function HorizontalShowcase({ projects }: HorizontalShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth - window.innerWidth;

      if (scrollWidth > 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollWidth + 600}`,
            pin: true,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${self.progress * 100}%`;
              }
            },
          },
        });

        tl.to(track, {
          x: -scrollWidth,
          ease: 'none',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [projects]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#000002] overflow-hidden flex flex-col justify-center select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Top Header inside pinned frame */}
      <div className="px-6 md:px-14 mb-8 max-w-7xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-purple-400 text-xs font-mono mb-3 border border-purple-500/25 shadow-xl">
          <Layers className="w-3.5 h-3.5" />
          <span>PORTFOLIO RUNWAY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-gradient">
          Explore Systems in Motion.
        </h2>
      </div>

      {/* Horizontal Runway Track */}
      <div
        ref={trackRef}
        className="flex gap-8 px-6 md:px-14 items-center w-max will-change-transform"
      >
        {projects.map((project, index) => {
          const techList = parseJsonArray<string>(project.techStack);

          return (
            <div
              key={project.id}
              className="relative w-[360px] sm:w-[440px] md:w-[500px] flex-shrink-0 glass-panel rounded-3xl p-6 border border-white/15 shadow-2xl flex flex-col justify-between group hover:border-blue-500/50 transition-all duration-500"
              data-cursor="view"
            >
              {/* Project Image */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/60 border border-white/10 mb-5 shadow-inner">
                <Image
                  src={project.coverMediaUrl}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="500px"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-blue-400">
                  {project.category}
                </div>
              </div>

              {/* Title & Desc */}
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-300 text-xs md:text-sm line-clamp-2 leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {techList.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[11px] text-neutral-300 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                  {techList.length > 4 && (
                    <span className="px-2 py-1 rounded-lg bg-white/5 text-[11px] text-neutral-500 font-mono">
                      +{techList.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-neutral-500 text-xs font-mono">0{index + 1} / 0{projects.length}</span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>View Experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Runway Progress Track Indicator */}
      <div className="absolute bottom-6 inset-x-6 md:inset-x-14 flex items-center gap-4">
        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
          <div ref={progressBarRef} className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-0 transition-all" />
        </div>
        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Runway Progress</span>
      </div>
    </section>
  );
}
