'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import MotionWrapper from '@/components/ui/MotionWrapper';
import MediaLightbox from '@/components/public/MediaLightbox';
import type { CertificateItem } from '@/types';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

export default function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);

  const categories = ['All', ...Array.from(new Set(certificates.map((c) => c.category)))];

  const filtered =
    selectedCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="certificates"
      className="py-24 px-6 max-w-editorial mx-auto border-b border-hairline"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified industry certifications across Google Cloud, Machine Learning, and Data Science."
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cert, idx) => (
          <MotionWrapper key={cert.id} delay={idx * 0.03}>
            <article
              onClick={() => setActiveCertificate(cert)}
              className="card-clean overflow-hidden flex flex-col h-full cursor-pointer group"
            >
              <div className="relative aspect-[16/10] w-full bg-surface-secondary border-b border-hairline overflow-hidden">
                <Image
                  src={cert.mediaUrl}
                  alt={cert.title}
                  fill
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                />
              </div>

              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <Badge variant="accent">{cert.category}</Badge>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-ink tracking-tight group-hover:text-accent transition-colors mb-1.5 line-clamp-2">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-ink-secondary flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="truncate">{cert.issuer}</span>
                  </p>
                </div>

                {cert.credentialUrl && (
                  <div className="pt-4 mt-4 border-t border-hairline flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Click to inspect</span>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-accent font-medium hover:underline"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          </MotionWrapper>
        ))}
      </div>

      <MediaLightbox
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
