'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Cpu, Layers, Zap } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AppleScrubSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Pre-calculate 3D particle torus points
    const points: { u: number; v: number; isAccent: boolean }[] = [];
    const uSteps = 24;
    const vSteps = 12;
    for (let i = 0; i < uSteps; i++) {
      const u = (i / uSteps) * Math.PI * 2;
      for (let j = 0; j < vSteps; j++) {
        const v = (j / vSteps) * Math.PI * 2;
        points.push({ u, v, isAccent: (i + j) % 5 === 0 });
      }
    }

    const state = {
      rotX: 0.3,
      rotY: 0,
      expansion: 1,
    };

    const drawMesh = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.28 * state.expansion;
      const tr = r * 0.45;
      const fov = 380;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const u = p.u + state.rotY;
        const v = p.v + state.rotX;

        const x3d = (r + tr * Math.cos(v)) * Math.cos(u);
        const y3d = (r + tr * Math.cos(v)) * Math.sin(u);
        const z3d = tr * Math.sin(v);

        const dist = 420 - z3d;
        const scale = fov / dist;
        const px = cx + x3d * scale;
        const py = cy + y3d * scale * 0.6;

        ctx.beginPath();
        ctx.arc(px, py, 2.2 * scale, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent ? 'rgba(191, 90, 242, 0.75)' : 'rgba(41, 151, 255, 0.6)';
        ctx.fill();
      }
    };

    drawMesh();

    const ctxGsap = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.8,
          onUpdate: () => {
            drawMesh();
          },
        },
      });

      tl.to(state, {
        rotY: Math.PI * 2.5,
        rotX: Math.PI * 1.2,
        expansion: 1.25,
        ease: 'none',
      }, 0);

      tl.to(step1Ref.current, { opacity: 0, scale: 0.9, y: -40, duration: 0.3 }, 0.2);
      tl.fromTo(step2Ref.current, { opacity: 0, scale: 1.1, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.3 }, 0.28);
      tl.to(step2Ref.current, { opacity: 0, scale: 0.9, y: -40, duration: 0.3 }, 0.6);
      tl.fromTo(step3Ref.current, { opacity: 0, scale: 1.1, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.3 }, 0.68);
    }, containerRef);

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      ctxGsap.revert();
    };
  }, []);

  return (
    <div
      id="showcase"
      ref={containerRef}
      className="relative w-full h-screen bg-[#000000] overflow-hidden flex items-center justify-center select-none will-change-transform"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Step 1 */}
      <div
        ref={step1Ref}
        className="absolute z-10 max-w-4xl px-6 text-center flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/20 text-blue-400 text-xs font-mono mb-4 shadow-xl">
          <Zap className="w-3.5 h-3.5" />
          <span>01 // CINEMATIC INTERACTIVITY</span>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-gradient-apple">
          Weightless Motion.
        </h2>
        <p className="mt-4 text-neutral-400 text-base md:text-xl max-w-2xl leading-relaxed">
          Hardware-accelerated rendering engineered for 120 FPS fluid response.
        </p>
      </div>

      {/* Step 2 */}
      <div
        ref={step2Ref}
        className="absolute z-10 max-w-4xl px-6 text-center flex flex-col items-center opacity-0 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-purple-500/20 text-purple-400 text-xs font-mono mb-4 shadow-xl">
          <Cpu className="w-3.5 h-3.5" />
          <span>02 // DISTRIBUTED ARCHITECTURE</span>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-gradient-apple">
          Micro-Optimized Scale.
        </h2>
        <p className="mt-4 text-neutral-400 text-base md:text-xl max-w-2xl leading-relaxed">
          Sub-millisecond execution with zero layout shifts and low memory footprint.
        </p>
      </div>

      {/* Step 3 */}
      <div
        ref={step3Ref}
        className="absolute z-10 max-w-4xl px-6 text-center flex flex-col items-center opacity-0 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4 shadow-xl">
          <Layers className="w-3.5 h-3.5" />
          <span>03 // ENTERPRISE RIGOR</span>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-gradient-apple">
          Proven at Millions.
        </h2>
        <p className="mt-4 text-neutral-400 text-base md:text-xl max-w-2xl leading-relaxed">
          From Kubernetes clusters to real-time telemetry, built for resilience.
        </p>
      </div>
    </div>
  );
}
