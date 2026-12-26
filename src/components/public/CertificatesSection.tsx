'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, ExternalLink, Maximize2, ShieldCheck, FolderOpen, Play } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import MotionWrapper from '@/components/ui/MotionWrapper';
import MediaLightbox from '@/components/public/MediaLightbox';
import type { CertificateItem } from '@/types';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

const INITIAL_VISIBLE = 6;

export default function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);

  const categories = ['All', ...Array.from(new Set(certificates.map((c) => c.category)))];

  const filtered =
    selectedCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === selectedCategory);

  const visible = filtered.slice(0, visibleCount);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section
      id="certificates"
      className="section-shell px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified industry certifications across Google Cloud, Machine Learning, Data Science, and Full-Stack Development."
          className="mb-0"
        />

        <div className="flex items-center flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium border transition-colors duration-150 ${
                  isActive
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-hairline bg-transparent text-ink-secondary hover:border-hairline-strong hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card-premium p-12 text-center">
          <FolderOpen className="w-8 h-8 text-ink-muted mx-auto mb-3" />
          <p className="text-sm text-ink-secondary">No certifications in this category yet.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((cert, idx) => (
              <MotionWrapper key={cert.id} delay={(idx % 3) * 0.05} className="h-full">
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveCertificate(cert)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCertificate(cert);
                    }
                  }}
                  aria-label={`View certificate: ${cert.title}`}
                  className="card-premium card-premium-hover overflow-hidden flex flex-col h-full cursor-pointer group"
                >
                  <div className={`relative aspect-[16/10] w-full border-b border-hairline overflow-hidden ${cert.mediaType === 'video' ? 'bg-black' : 'bg-white'}`}>
                    {cert.mediaType === 'video' ? (
                      <>
                        <video
                          src={cert.mediaUrl}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </span>
                        </span>
                      </>
                    ) : (
                      <Image
                        src={cert.mediaUrl}
                        alt={cert.title}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      />
                    )}
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant="accent" className="max-w-[78%] truncate">
                          {cert.category}
                        </Badge>
                        <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                          {cert.issueDate}
                        </span>
                      </div>

                      <h3 className="font-display text-[15px] font-semibold text-ink tracking-tight leading-snug group-hover:text-accent transition-colors mb-2 line-clamp-2">
                        {cert.title}
                      </h3>

                      <p className="text-xs text-ink-secondary flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span className="line-clamp-1">{cert.issuer}</span>
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-hairline flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-ink-muted">
                        <Maximize2 className="w-3 h-3" />
                        <span>Click to inspect</span>
                      </span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </MotionWrapper>
            ))}
          </div>

          {filtered.length > INITIAL_VISIBLE && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => (prev >= filtered.length ? INITIAL_VISIBLE : filtered.length))
                }
                className="btn btn-secondary px-5"
              >
                {visibleCount < filtered.length
                  ? `Show all ${filtered.length} certifications`
                  : 'Show fewer'}
              </button>
            </div>
          )}
        </>
      )}

      <MediaLightbox
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
