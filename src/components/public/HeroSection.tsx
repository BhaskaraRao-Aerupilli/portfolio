'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, Award, Code2, Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import { HeroSectionData } from '@/types';

interface HeroSectionProps {
  data: HeroSectionData;
  authorName?: string;
  authorTitle?: string;
}

export default function HeroSection({
  data,
  authorName = "Aerupilli Bhaskara Rao",
  authorTitle = "IT Engineer | Google Cloud Certified Professional Data Engineer"
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-36 pb-24 max-w-5xl mx-auto"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Verified Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-950/40 border border-blue-500/20 dark:border-blue-500/30 text-blue-600 dark:text-blue-300 text-xs font-mono tracking-tight mb-6 shadow-sm"
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
        <span>Google Cloud Certified Professional Data Engineer</span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.08] mb-6"
      >
        {authorName}
      </motion.h1>

      {/* Role / Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg sm:text-xl md:text-2xl text-slate-700 dark:text-slate-200 font-semibold tracking-[-0.015em] mb-6 max-w-3xl"
      >
        Architecting Scalable Data Solutions, ML Recommenders &amp; Full-Stack Systems
      </motion.p>

      {/* Resume Summary */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed tracking-normal mb-10"
      >
        B.Tech Information Technology student at St. Martin&apos;s Engineering College (CGPA: 8.4) with strong skills in SQL, Python, exploratory data analysis, and machine learning. Experienced in building scalable data pipelines and generating actionable analytical insights.
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-14"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <span>View Projects</span>
          <ArrowRight className="w-4 h-4" />
        </a>

        <a
          href="#certificates"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-800 dark:text-white text-sm font-semibold transition-all hover:-translate-y-0.5"
        >
          <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Certifications</span>
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-300 dark:border-white/20 hover:border-slate-400 dark:hover:border-white/40 text-slate-700 dark:text-slate-200 text-sm font-medium transition-all hover:-translate-y-0.5"
        >
          <Mail className="w-4 h-4" />
          <span>Contact Me</span>
        </a>
      </motion.div>

      {/* Quick Highlights Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
      >
        <div className="card-clean p-5 text-center">
          <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">8.4</div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">B.Tech CGPA</div>
        </div>

        <div className="card-clean p-5 text-center">
          <div className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">200+</div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">LeetCode DSA Solved</div>
        </div>

        <div className="card-clean p-5 text-center">
          <div className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">GCP</div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Professional Data Engineer</div>
        </div>

        <div className="card-clean p-5 text-center">
          <div className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400 mb-1">10+</div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">Industry Credentials</div>
        </div>
      </motion.div>
    </section>
  );
}
