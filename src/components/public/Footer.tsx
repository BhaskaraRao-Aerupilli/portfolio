import React from 'react';
import Link from 'next/link';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUp,
  Download,
} from 'lucide-react';
import type { SiteSettingsData } from '@/types';

interface FooterProps {
  settings: SiteSettingsData;
}

const footerLinks = [
  { name: 'Projects', href: '/#projects' },
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Certifications', href: '/#certificates' },
  { name: 'Contact', href: '/#contact' },
];

export default function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  const initials = settings.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="max-w-editorial mx-auto px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink font-display text-xs font-bold text-canvas">
                {initials}
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink">
                {settings.authorName}
              </span>
            </Link>
            <p className="mt-4 text-sm text-ink-secondary leading-relaxed max-w-sm">
              {settings.authorTitle}. Building reliable data pipelines, applied AI systems, and polished full-stack products.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${settings.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-4">
              Navigate
            </p>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-secondary hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-4">
              Get in Touch
            </p>
            <a
              href={`mailto:${settings.email}`}
              className="flex w-fit max-w-full items-start gap-2.5 text-[13px] sm:text-sm text-ink-secondary hover:text-accent transition-colors break-words"
            >
              <Mail className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
              <span>{settings.email}</span>
            </a>
            <p className="mt-3 flex items-start gap-2.5 text-sm text-ink-secondary">
              <MapPin className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
              <span>{settings.location}</span>
            </p>

            {settings.resumeUrl && (
              <div className="mt-5">
                <a
                  href={settings.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary px-3.5 py-2 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            &copy; {year} {settings.authorName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-ink-muted">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 -mx-2 transition-colors hover:bg-surface-secondary hover:text-ink"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
