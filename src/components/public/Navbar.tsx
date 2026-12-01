'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, Menu, X, Lock } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

interface NavbarProps {
  authorName?: string;
}

const navLinks = [
  { name: 'Projects', href: '/#projects', id: 'projects' },
  { name: 'About', href: '/#about', id: 'about' },
  { name: 'Skills', href: '/#skills', id: 'skills' },
  { name: 'Experience', href: '/#experience', id: 'experience' },
  { name: 'Certifications', href: '/#certificates', id: 'certificates' },
  { name: 'Contact', href: '/#contact', id: 'contact' },
];

export default function Navbar({ authorName = 'Aerupilli Bhaskara Rao' }: NavbarProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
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
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-hairline'
          : 'bg-canvas/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-semibold text-sm tracking-tight text-ink hover:text-accent transition-colors truncate"
        >
          {authorName}
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'text-ink font-medium bg-surface-secondary'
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
            className="p-2 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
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

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-hairline bg-surface text-ink-secondary hover:text-ink transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-surface px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-ink-secondary hover:text-ink transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-sm text-accent font-medium"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Dashboard</span>
          </Link>
        </div>
      )}
    </header>
  );
}
