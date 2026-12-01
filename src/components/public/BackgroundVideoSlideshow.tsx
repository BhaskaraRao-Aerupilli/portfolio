'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function BackgroundVideoSlideshow() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroThreshold = window.innerHeight * 0.75; // Stop when scrolled past 75% of viewport

      if (scrollY > heroThreshold) {
        setIsScrolledPastHero(true);
        // Pause playback to save GPU/CPU and eliminate background distractions
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      } else {
        setIsScrolledPastHero(false);
        // Resume video smoothly when returning to top
        if (videoRef.current && videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }

      // Smooth gradual fade-out as user begins scrolling down
      const fadeProgress = Math.min(Math.max(1 - scrollY / (window.innerHeight * 0.7), 0), 1);
      setOpacity(fadeProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden select-none transition-opacity duration-500 ease-out"
      style={{
        opacity: opacity,
        visibility: opacity <= 0.02 ? 'hidden' : 'visible',
      }}
    >
      {/* Hero Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: 'brightness(0.65) contrast(1.1) saturate(1.15)',
        }}
      >
        <source src="/videos/bg_video_hero.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Overlays for crisp readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090a0f]/75 via-[#090a0f]/40 to-[#090a0f]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(9,10,15,0.75)_100%)] pointer-events-none" />

      {/* Live Video Indicator Badge (Only shown while in Hero view) */}
      {!isScrolledPastHero && (
        <div className="pointer-events-auto absolute bottom-6 right-6 z-30 flex items-center gap-3 bg-black/80 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-full shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-white/90 font-medium">
              Hero Scene
            </span>
          </div>
          <div className="h-3 w-px bg-white/20" />
          <button
            onClick={toggleAudio}
            className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-blue-400" />}
          </button>
        </div>
      )}
    </div>
  );
}
