'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Award, Calendar, CheckCircle2, Shield } from 'lucide-react';
import Image from 'next/image';
import { CertificateItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';

interface MediaLightboxProps {
  item: CertificateItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MediaLightbox({ item, isOpen, onClose }: MediaLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const tags = parseJsonArray<string>(item.tags);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 dark:bg-black/90 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-[32px] p-6 md:p-10 shadow-2xl text-neutral-900 dark:text-white"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Media Preview */}
            <div className="lg:col-span-7 relative w-full aspect-[4/3] rounded-[24px] overflow-hidden bg-neutral-950 p-2 border border-neutral-200/60 dark:border-white/10 flex items-center justify-center shadow-inner">
              {item.mediaType === 'video' ? (
                <video
                  src={item.mediaUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={item.mediaUrl}
                    alt={item.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 600px"
                  />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider font-mono">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                  Issued by <span className="text-neutral-900 dark:text-white font-medium">{item.issuer}</span>
                </p>

                {/* Metadata badges */}
                <div className="space-y-2 py-3 border-y border-neutral-200/60 dark:border-white/10 text-xs text-neutral-700 dark:text-neutral-300 font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Issued Date
                    </span>
                    <span>{item.issueDate}</span>
                  </div>
                  {item.expiryDate && (
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" /> Validity
                      </span>
                      <span>{item.expiryDate}</span>
                    </div>
                  )}
                  {item.credentialId && (
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" /> Document Ref
                      </span>
                      <span className="text-blue-600 dark:text-blue-400 truncate max-w-[160px]">{item.credentialId}</span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-neutral-700 dark:text-neutral-400 text-[11px] border border-neutral-200/60 dark:border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Link */}
              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-500/25"
                >
                  <span>Open in Google Drive</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
