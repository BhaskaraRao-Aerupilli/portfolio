'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  FolderGit2,
  Award,
  Cpu,
  Briefcase,
  Quote,
  Sparkles,
  Image as ImageIcon,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Projects', href: '/admin/projects', icon: FolderGit2 },
  { name: 'Certificates', href: '/admin/certificates', icon: Award },
  { name: 'Skills', href: '/admin/skills', icon: Cpu },
  { name: 'Experience', href: '/admin/experience', icon: Briefcase },
  { name: 'Testimonials', href: '/admin/testimonials', icon: Quote },
  { name: 'Homepage Hero', href: '/admin/hero', icon: Sparkles },
  { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { name: 'Inquiries', href: '/admin/messages', icon: Mail },
  { name: 'Settings & SEO', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <aside className="w-full md:w-64 bg-surface border-b md:border-b-0 md:border-r border-hairline flex flex-col justify-between p-4 md:h-screen md:sticky md:top-0 shrink-0">
      <div>
        <div className="flex items-center justify-between px-3 py-3 mb-4 border-b border-hairline">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-ink tracking-tight">Portfolio CMS</h2>
              <p className="text-[11px] text-ink-muted font-mono">Admin</p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-lg border border-hairline hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
          >
            {mounted ? (
              resolvedTheme === 'dark' ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )
            ) : (
              <span className="w-3.5 h-3.5 block" />
            )}
          </button>
        </div>

        <nav className="flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-accent text-white'
                    : 'text-ink-secondary hover:text-ink hover:bg-surface-secondary'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:block pt-4 border-t border-hairline space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-ink-secondary hover:text-ink hover:bg-surface-secondary transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors font-medium"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
