'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

interface NavbarProps {
  authorName?: string;
  resumeUrl?: string | null;
}

const navLinks = [
  { name: 'Projects', href: '/#projects', id: 'projects' },
  { name: 'About', href: '/#about', id: 'about' },
  { name: 'Skills', href: '/#skills', id: 'skills' },
  { name: 'Experience', href: '/#experience', id: 'experience' },
  { name: 'Certifications', href: '/#certificates', id: 'certificates' },
  { name: 'Contact', href: '/#contact', id: 'contact' },
];

export default function Navbar({ authorName = 'Aerupilli Bhaskara Rao', resumeUrl = '/resume.pdf' }: NavbarProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  const initials = authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setIsScrolled(y > 12);

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0);

    const sectionIds = ['hero', 'projects', 'about', 'skills', 'experience', 'certificates', 'contact'];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 180) {
          setActiveSection(id);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleScroll]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'glass-strong border-b border-hairline shadow-[0_12px_40px_-24px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-canvas/70 backdrop-blur-md'
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 h-[72px] flex items-center justify-between gap-3">
        <Link
          href="/"
          className="group flex items-center gap-2.5 min-w-0"
          aria-label={`${authorName} — Home`}
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent via-[#6657ff] to-accent-2 text-[12px] font-bold tracking-tight text-white font-display shadow-[0_8px_24px_-8px_rgba(79,107,255,0.8)] transition-transform duration-300 group-hover:scale-105">
            {initials}
          </span>
          <span className="hidden sm:inline xl:hidden whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-ink">
            Bhaskara Rao
          </span>
          <span className="hidden xl:inline whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-ink">
            {authorName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 rounded-full border border-hairline bg-surface/50 p-1 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-ink font-medium bg-surface shadow-sm'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/70 text-ink-secondary hover:text-accent hover:border-accent transition-colors"
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )
            ) : (
              <span className="w-4 h-4 block" />
            )}
          </button>

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden sm:inline-flex px-4 py-2 text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/70 text-ink-secondary hover:text-ink transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-3 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav" className="lg:hidden absolute inset-x-0 top-full px-4 pt-2 pb-4">
          <div className="bg-surface rounded-2xl border border-hairline shadow-2xl p-3 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <nav aria-label="Mobile" className="space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-accent'
                        : 'text-ink-secondary hover:bg-surface-secondary hover:text-ink'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {String(navLinks.findIndex((l) => l.id === link.id) + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}
            </nav>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-primary w-full mt-3"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
