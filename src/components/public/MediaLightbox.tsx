'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import {
  X,
  ExternalLink,
  Calendar,
  Award,
  Hash,
  ShieldCheck,
  CalendarClock,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { parseJsonArray } from '@/lib/utils';
import type { CertificateItem } from '@/types';

interface MediaLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function MediaLightbox({ certificate, onClose }: MediaLightboxProps) {
  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const tags = parseJsonArray<string>(certificate.tags);
  const isVideo = certificate.mediaType === 'video';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl border border-hairline bg-surface shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/90 text-ink-secondary shadow-md backdrop-blur transition-colors hover:text-ink hover:border-[color:var(--accent)]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div
            className={`relative md:col-span-7 min-h-[280px] md:min-h-[520px] flex items-center justify-center ${
              isVideo ? 'bg-black' : 'bg-white'
            }`}
          >
            {isVideo ? (
              <video
                src={certificate.mediaUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            ) : (
              <Image
                src={certificate.mediaUrl}
                alt={certificate.title}
                fill
                className="object-contain p-5 sm:p-7"
                sizes="(max-width: 768px) 100vw, 600px"
              />
            )}
          </div>

          <div className="md:col-span-5 p-6 sm:p-8 flex flex-col">
            <Badge variant="accent" className="self-start mb-4">
              {certificate.category}
            </Badge>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight leading-snug">
              {certificate.title}
            </h3>

            <p className="text-sm text-ink-secondary mt-3 flex items-start gap-2">
              <Award className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>{certificate.issuer}</span>
            </p>

            <div className="mt-6 pt-5 border-t border-hairline space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-ink-muted">
                  <Calendar className="w-3.5 h-3.5" />
                  Issued
                </span>
                <span className="font-medium text-ink">{certificate.issueDate}</span>
              </div>

              {certificate.expiryDate && (
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-ink-muted">
                    <CalendarClock className="w-3.5 h-3.5" />
                    Expires
                  </span>
                  <span className="font-medium text-ink">{certificate.expiryDate}</span>
                </div>
              )}

              {certificate.credentialId && (
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-ink-muted">
                    <Hash className="w-3.5 h-3.5" />
                    Credential ID
                  </span>
                  <span className="font-medium text-ink truncate max-w-[180px]">
                    {certificate.credentialId}
                  </span>
                </div>
              )}
            </div>

            {tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            )}

            {certificate.credentialUrl && (
              <div className="mt-6 md:mt-auto md:pt-6">
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="mt-2.5 text-center text-[11px] text-ink-muted">
                  Opens the original credential in a new tab
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
