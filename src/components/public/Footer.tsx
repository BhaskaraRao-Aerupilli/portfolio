import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import type { SiteSettingsData } from '@/types';

interface FooterProps {
  settings: SiteSettingsData;
}

export default function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="max-w-editorial mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-ink">{settings.authorName}</p>
          <p className="text-xs text-ink-muted mt-0.5">
            &copy; {year} &middot; {settings.authorTitle}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-ink-secondary">
          <Link href="/#projects" className="hover:text-ink transition-colors">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-ink transition-colors">
            About
          </Link>
          <Link href="/#experience" className="hover:text-ink transition-colors">
            Experience
          </Link>
          <Link href="/#contact" className="hover:text-ink transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {settings.githubUrl && (
            <a
              href={settings.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg border border-hairline hover:bg-surface-secondary text-ink-muted hover:text-ink transition-colors"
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
              className="p-2 rounded-lg border border-hairline hover:bg-surface-secondary text-ink-muted hover:text-ink transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${settings.email}`}
            aria-label="Email"
            className="p-2 rounded-lg border border-hairline hover:bg-surface-secondary text-ink-muted hover:text-ink transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="p-2 rounded-lg border border-hairline hover:bg-surface-secondary text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
