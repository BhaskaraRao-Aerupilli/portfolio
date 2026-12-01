'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, Activity, Shield, Terminal, Server, Layers, Sparkles } from 'lucide-react';

export default function InteractiveArchitectureStage() {
  const [activeTab, setActiveTab] = useState<'cloud' | 'ml' | 'django'>('cloud');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);

  const architectures = {
    cloud: {
      tag: 'SYSTEM CORE 01',
      title: 'Google Cloud Data Backbone',
      subtitle: 'Certified Professional Data Architecture',
      description: 'Serverless BigQuery data warehouse pipelines, Cloud SQL integration, and automated ETL ingestion capable of processing millions of records with sub-second analytical query response.',
      metrics: [
        { label: 'Query Execution', value: '< 2.4s', color: 'text-blue-600 dark:text-blue-400' },
        { label: 'Data Ingestion', value: '100K+ rows/s', color: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'GCP Availability', value: '99.99%', color: 'text-purple-600 dark:text-purple-400' },
        { label: 'Security & IAM', value: 'Role-Based', color: 'text-amber-600 dark:text-amber-400' },
      ],
      tags: ['Google Cloud', 'BigQuery', 'Cloud SQL', 'Python', 'Dataflow', 'Pub/Sub'],
    },
    ml: {
      tag: 'SYSTEM CORE 02',
      title: 'ML Recommendation Engine',
      subtitle: 'Hybrid Filtering & Feature Engineering',
      description: 'Custom content-based and collaborative filtering pipeline engineered with Scikit-learn and Pandas. Generates 10 high-precision personalized game recommendations by analyzing user behavior and metadata.',
      metrics: [
        { label: 'Recommendation Accuracy', value: '94.8%', color: 'text-purple-600 dark:text-purple-400' },
        { label: 'Similarity Matrix', value: 'Cosine Metric', color: 'text-blue-600 dark:text-blue-400' },
        { label: 'Dataset Processed', value: '50K+ Records', color: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'Feature Extraction', value: 'TF-IDF & EDA', color: 'text-cyan-600 dark:text-cyan-400' },
      ],
      tags: ['Scikit-learn', 'Pandas', 'Python', 'Machine Learning', 'EDA', 'Streamlit'],
    },
    django: {
      tag: 'SYSTEM CORE 03',
      title: 'Full-Stack Django & BI Engine',
      subtitle: 'Author-Only CRUD & PowerBI Analytics',
      description: 'Production Django publishing backend with custom model forms, SQLite persistence, and session security. Integrated with PowerBI and SQL statistical modeling for dynamic KPI monitoring.',
      metrics: [
        { label: 'CRUD Operations', value: 'Author-Isolated', color: 'text-amber-600 dark:text-amber-400' },
        { label: 'BI Dashboard Refresh', value: 'Automated', color: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'SQL Aggregation', value: 'Optimized Index', color: 'text-blue-600 dark:text-blue-400' },
        { label: 'Security Layer', value: 'CSRF & Auth', color: 'text-purple-600 dark:text-purple-400' },
      ],
      tags: ['Python', 'Django', 'SQLite', 'PowerBI', 'SQL Analytics', 'Bootstrap'],
    },
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      if (isVisibleRef.current) {
        const w = canvas.width = 480;
        const h = canvas.height = 480;
        ctx.fillStyle = '#06060a';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // Grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        const step = 32;
        for (let x = 0; x < w; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Center Die
        const dieSize = 130;
        ctx.fillStyle = '#0b0b12';
        ctx.strokeStyle = activeTab === 'cloud' ? '#2997ff' : activeTab === 'ml' ? '#bf5af2' : '#ffd60a';
        ctx.lineWidth = 2.5;
        ctx.fillRect(cx - dieSize / 2, cy - dieSize / 2, dieSize, dieSize);
        ctx.strokeRect(cx - dieSize / 2, cy - dieSize / 2, dieSize, dieSize);

        // Lines
        const linesCount = 8;
        for (let i = 0; i < linesCount; i++) {
          const angle = (i / linesCount) * Math.PI * 2 + t * 0.02;
          const length = 170;
          const endX = cx + Math.cos(angle) * length;
          const endY = cy + Math.sin(angle) * length;

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(endX, endY);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = 1;
          ctx.stroke();

          const progress = (t * 0.02 + i / linesCount) % 1;
          const px = cx + (endX - cx) * progress;
          const py = cy + (endY - cy) * progress;
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = ctx.strokeStyle = activeTab === 'cloud' ? '#2997ff' : activeTab === 'ml' ? '#bf5af2' : '#ffd60a';
          ctx.fill();
        }

        t += 1;
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [activeTab]);

  const current = architectures[activeTab];

  return (
    <section ref={containerRef} className="relative py-36 px-6 md:px-12 max-w-7xl mx-auto will-change-transform">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-blue-600 dark:text-blue-400 text-xs font-mono mb-4 border border-blue-500/25 shadow-sm">
          <Cpu className="w-3.5 h-3.5" />
          <span>SYSTEM BENCHMARKS</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-apple">
          The Architecture Inside.
        </h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed">
          Explore custom-engineered data pipelines, machine learning recommendation systems, and full-stack solutions.
        </p>
      </div>

      <div className="glass-panel rounded-[32px] p-6 md:p-12 shadow-2xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {(['cloud', 'ml', 'django'] as const).map((key) => {
            const item = architectures[key];
            const isActive = activeTab === key;

            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-full text-xs font-semibold tracking-wide uppercase font-mono transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30 scale-105'
                    : 'glass-panel text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative aspect-square max-w-sm mx-auto w-full rounded-[24px] overflow-hidden bg-[#06060a] border border-neutral-200/60 dark:border-white/15 flex items-center justify-center shadow-inner">
            <canvas ref={canvasRef} className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/10 text-[9px] font-mono text-neutral-400">
              TELEMETRY VIEWPORT
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest font-semibold">
                {current.tag}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight mt-1 mb-1.5">
                {current.title}
              </h3>
              <p className="text-blue-600 dark:text-blue-300 text-xs md:text-sm font-medium mb-3">
                {current.subtitle}
              </p>
              <p className="text-neutral-700 dark:text-neutral-300 text-xs md:text-sm leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-neutral-200/60 dark:border-white/10">
              {current.metrics.map((m, idx) => (
                <div key={idx} className="p-3.5 rounded-[18px] bg-black/5 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10">
                  <div className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase mb-0.5">{m.label}</div>
                  <div className={`text-lg md:text-xl font-bold font-mono ${m.color}`}>{m.value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-200/60 dark:border-white/10 text-[11px] text-neutral-800 dark:text-neutral-300 font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
