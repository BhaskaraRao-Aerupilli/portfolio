'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, Maximize2, ExternalLink, Calendar, X } from 'lucide-react';
import Image from 'next/image';
import { CertificateItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

export default function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const categories = ['All', ...Array.from(new Set(certificates.map((c) => c.category)))];

  const filtered = selectedCategory === 'All'
    ? certificates
    : certificates.filter((c) => c.category === selectedCategory);

  const activeTags = activeCert ? parseJsonArray<string>(activeCert.tags) : [];

  return (
    <section id="certificates" className="py-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-3">
          <Award className="w-3.5 h-3.5" />
          <span>VERIFIED CREDENTIALS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Industry Certifications
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Accredited credentials across Google Cloud, machine learning, data science, and full-stack development.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-sm font-semibold scale-105'
                : 'bg-white dark:bg-[#0f1219] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cert, idx) => {
          const tags = parseJsonArray<string>(cert.tags);

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setActiveCert(cert)}
              className="card-clean p-5 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Framed Thumbnail */}
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 mb-4 border border-slate-200 dark:border-white/10 flex items-center justify-center p-2">
                  <Image
                    src={cert.mediaUrl}
                    alt={cert.title}
                    fill
                    className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-blue-300">
                    {cert.category}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-semibold mb-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{cert.issuer}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {cert.title}
                </h3>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono py-2 border-t border-slate-200/80 dark:border-white/10 mb-3">
                  <span>Issued: {cert.issueDate}</span>
                  {cert.credentialId && (
                    <span className="truncate max-w-[120px]">{cert.credentialId}</span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold inline-flex items-center gap-1">
                    View Document <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 rounded text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors"
                      title="Open in Google Drive"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0f1219] border border-slate-200 dark:border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-900 dark:text-white"
            >
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden bg-slate-950 p-2 mb-6 border border-slate-200 dark:border-white/10 flex items-center justify-center">
                <Image
                  src={activeCert.mediaUrl}
                  alt={activeCert.title}
                  fill
                  className="object-contain p-2"
                  sizes="800px"
                />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
                  {activeCert.category}
                </span>
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight mb-1">
                {activeCert.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                Issued by <span className="font-semibold text-slate-900 dark:text-white">{activeCert.issuer}</span>
              </p>

              <div className="space-y-2 py-3 border-y border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-slate-400 mb-6">
                <div className="flex justify-between">
                  <span>Issued Date:</span>
                  <span className="text-slate-900 dark:text-white font-semibold">{activeCert.issueDate}</span>
                </div>
                {activeCert.credentialId && (
                  <div className="flex justify-between">
                    <span>Credential Ref:</span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">{activeCert.credentialId}</span>
                  </div>
                )}
              </div>

              {activeCert.credentialUrl && (
                <a
                  href={activeCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <span>Open Full Document in Google Drive</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
