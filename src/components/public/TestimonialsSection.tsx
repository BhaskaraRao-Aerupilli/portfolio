'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Image from 'next/image';
import { TestimonialItem } from '@/types';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

function TestimonialAmbientCard({ item, index }: { item: TestimonialItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y, opacity: 0.2 });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative glass-panel p-8 md:p-10 rounded-[28px] hover:border-amber-500/40 transition-all duration-500 flex flex-col justify-between overflow-hidden group shadow-2xl"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(circle 300px at ${mousePos.x}% ${mousePos.y}%, rgba(251, 191, 36, 0.1), transparent 70%)`,
          opacity: mousePos.opacity,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-1.5 mb-6 text-amber-500">
          {Array.from({ length: item.rating || 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-500" />
          ))}
        </div>

        <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base leading-relaxed italic mb-8 font-normal">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-4 pt-5 border-t border-neutral-200/60 dark:border-white/10">
        {item.avatarUrl ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-300 dark:border-white/20 shadow-md">
            <Image
              src={item.avatarUrl}
              alt={item.name}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full bg-blue-600/10 dark:bg-blue-600/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-base border border-blue-500/30">
            {item.name[0]}
          </div>
        )}
        <div>
          <h4 className="font-bold text-neutral-900 dark:text-white text-sm">{item.name}</h4>
          <p className="text-neutral-600 dark:text-neutral-400 text-xs">
            {item.role}, <span className="text-neutral-900 dark:text-white font-medium">{item.company}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="relative py-36 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-amber-600 dark:text-amber-400 text-xs font-mono mb-4 border border-amber-500/25 shadow-sm"
        >
          <Quote className="w-3.5 h-3.5" />
          <span>LEADERSHIP ENDORSEMENTS</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-apple"
        >
          Trusted by Leaders.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed"
        >
          Direct feedback from engineering vice presidents, design directors, and CTOs.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <TestimonialAmbientCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
