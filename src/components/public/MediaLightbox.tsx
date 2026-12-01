'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, ExternalLink, Calendar, Award, Hash } from 'lucide-react';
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
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const tags = parseJsonArray<string>(certificate.tags);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto card-clean p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7 relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface-secondary border border-hairline">
            {certificate.mediaType === 'video' ? (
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
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 600px"
              />
            )}
          </div>

          <div className="md:col-span-5 space-y-5 pr-4">
            <div>
              <Badge variant="accent" className="mb-3">
                {certificate.category}
              </Badge>
              <h3 className="text-xl font-semibold text-ink tracking-tight">
                {certificate.title}
              </h3>
              <p className="text-sm text-ink-secondary mt-1 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-accent shrink-0" />
                <span>{certificate.issuer}</span>
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono text-ink-muted pt-4 border-t border-hairline">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Issued: {certificate.issueDate}</span>
              </div>
              {certificate.credentialId && (
                <div className="flex items-center gap-2">
                  <Hash className="w-3.5 h-3.5" />
                  <span className="truncate">ID: {certificate.credentialId}</span>
                </div>
              )}
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            )}

            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span>Verify Credential</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
