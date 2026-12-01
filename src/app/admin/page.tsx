import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  FolderGit2,
  Award,
  Cpu,
  Mail,
  Image as ImageIcon,
  ArrowRight,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth-guard';
import AdminHeader from '@/components/admin/AdminHeader';
import { formatDate } from '@/lib/utils';

export const revalidate = 0;

export default async function AdminDashboard() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const [
    publishedProjects,
    draftProjects,
    certificatesCount,
    skillsCount,
    messagesCount,
    unreadMessagesCount,
    mediaCount,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count({ where: { status: 'PUBLISHED' } }),
    prisma.project.count({ where: { status: 'DRAFT' } }),
    prisma.certificate.count(),
    prisma.skill.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.mediaFile.count(),
    prisma.contactMessage.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
  ]);

  const statCards = [
    {
      title: 'Projects',
      count: publishedProjects + draftProjects,
      sub: `${publishedProjects} published · ${draftProjects} draft`,
      icon: FolderGit2,
      href: '/admin/projects',
    },
    {
      title: 'Certificates',
      count: certificatesCount,
      sub: 'Verified credentials',
      icon: Award,
      href: '/admin/certificates',
    },
    {
      title: 'Skills',
      count: skillsCount,
      sub: 'Technical matrix',
      icon: Cpu,
      href: '/admin/skills',
    },
    {
      title: 'Inquiries',
      count: messagesCount,
      sub: unreadMessagesCount > 0 ? `${unreadMessagesCount} unread` : 'All read',
      icon: Mail,
      href: '/admin/messages',
    },
    {
      title: 'Media Library',
      count: mediaCount,
      sub: 'Uploaded assets',
      icon: ImageIcon,
      href: '/admin/media',
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <AdminHeader
        title="Dashboard"
        subtitle="Manage portfolio projects, credentials, homepage content, and SEO settings."
        actionButton={
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover:bg-surface-secondary text-xs font-medium text-ink transition-colors"
          >
            <span>Open Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="card-clean p-5 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors" />
              </div>

              <div>
                <div className="text-2xl font-semibold text-ink mb-0.5">
                  {card.count}
                </div>
                <div className="text-xs font-medium text-ink-secondary">{card.title}</div>
                <div className="text-[11px] font-mono text-ink-muted mt-1">{card.sub}</div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 card-clean p-6">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-hairline">
            <div>
              <h2 className="text-base font-semibold text-ink">Recent Inquiries</h2>
              <p className="text-xs text-ink-muted">Latest contact form submissions</p>
            </div>
            <Link
              href="/admin/messages"
              className="text-xs text-accent hover:underline font-medium inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="text-center py-10 text-ink-muted text-xs">
              No inquiries received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 rounded-xl bg-canvas border border-hairline flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm text-ink truncate">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded bg-accent-soft text-accent text-[10px] font-mono">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-ink-muted truncate">{msg.email}</p>
                    <p className="text-xs text-ink-secondary mt-1.5 line-clamp-2">
                      {msg.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-ink-muted shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(msg.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 card-clean p-6 space-y-3">
          <h2 className="text-base font-semibold text-ink pb-3 border-b border-hairline">
            Quick Actions
          </h2>
          <Link
            href="/admin/projects"
            className="block p-3 rounded-lg bg-canvas border border-hairline hover:border-accent/40 text-xs font-medium text-ink transition-colors"
          >
            Manage Projects &amp; Case Studies →
          </Link>
          <Link
            href="/admin/hero"
            className="block p-3 rounded-lg bg-canvas border border-hairline hover:border-accent/40 text-xs font-medium text-ink transition-colors"
          >
            Edit Homepage Hero →
          </Link>
          <Link
            href="/admin/settings"
            className="block p-3 rounded-lg bg-canvas border border-hairline hover:border-accent/40 text-xs font-medium text-ink transition-colors"
          >
            Update About Me &amp; SEO Settings →
          </Link>
        </div>
      </div>
    </div>
  );
}
