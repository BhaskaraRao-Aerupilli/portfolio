'use client';

import React, { useEffect, useRef, useState } from 'react';

interface MotionWrapperProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Lightweight scroll-reveal wrapper.
 * Uses IntersectionObserver + CSS transitions (SSR-safe, no hydration mismatch,
 * and fully honours prefers-reduced-motion via CSS).
 */
export default function MotionWrapper({
  children,
  delay = 0,
  className,
}: MotionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Elements already in view — or above the viewport after scroll restoration —
    // should reveal right away.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className ?? ''}`.trim()}
      style={delay ? { transitionDelay: `${Math.min(delay, 0.3)}s` } : undefined}
    >
      {children}
    </div>
  );
}
