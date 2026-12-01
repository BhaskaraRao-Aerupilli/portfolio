import React from 'react';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminHeader from '@/components/admin/AdminHeader';
import Link from 'next/link';
import {
  FolderGit2,
  Award,
  Cpu,
  Mail,
  Image as ImageIcon,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const revalidate = 0;

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/admin/login');
  }

  const [
    projectsCount,
    certificatesCount,
    skillsCount,
    messagesCount,
    unreadMessagesCount,
    mediaCount,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.certificate.count(),
    prisma.skill.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.mediaFile.count(),
    prisma.contactMessage.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
  ]);

  const statCards = [
    { title: 'Projects', count: projectsCount, icon: FolderGit2, href: '/admin/projects', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Certificates', count: certificatesCount, icon: Award, href: '/admin/certificates', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { title: 'Skills & Tech', count: skillsCount, icon: Cpu, href: '/admin/skills', color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { title: 'Inquiries', count: messagesCount, badge: unreadMessagesCount > 0 ? `${unreadMessagesCount} new` : null, icon: Mail, href: '/admin/messages', color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { title: 'Media Library', count: mediaCount, icon: ImageIcon, href: '/admin/media', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  ];

  return (
    <div className="space-y-8">
      <AdminHeader
        title="Dashboard Overview"
        subtitle="Manage dynamic portfolio resources, review contact inquiries, and upload media assets."
      />

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                {card.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-bold">
                    {card.badge}
                  </span>
                )}
              </div>

              <div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                  {card.count}
                </div>
                <div className="text-xs text-neutral-400 font-medium">{card.title}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Contact Inquiries & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Inquiries (8 cols) */}
        <div className="lg:col-span-8 glass-panel p-6 md:p-8 rounded-3xl border border-white/10">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white">Recent Inquiries</h3>
              <p className="text-xs text-neutral-400">Incoming messages from the contact form</p>
            </div>
            <Link
              href="/admin/messages"
              className="text-xs text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-xs">
              No inquiries received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-xs">{msg.name}</span>
                      <span className="text-[11px] text-neutral-400">({msg.email})</span>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold">
                          Unread
                        </span>
                      )}
                    </div>
                    {msg.subject && <p className="text-xs font-medium text-blue-300 truncate">{msg.subject}</p>}
                    <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">{msg.message}</p>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 flex-shrink-0">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-white/10">
            <h3 className="text-base font-bold text-white mb-4">Quick Management</h3>
            <div className="space-y-2">
              <Link
                href="/admin/projects"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-blue-600/20 text-xs text-neutral-300 hover:text-white border border-white/5 transition-all"
              >
                <span>Add New Project</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
              </Link>
              <Link
                href="/admin/certificates"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-emerald-600/20 text-xs text-neutral-300 hover:text-white border border-white/5 transition-all"
              >
                <span>Add Certification</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
              </Link>
              <Link
                href="/admin/media"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-cyan-600/20 text-xs text-neutral-300 hover:text-white border border-white/5 transition-all"
              >
                <span>Upload Media Assets</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
              </Link>
              <Link
                href="/admin/hero"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-purple-600/20 text-xs text-neutral-300 hover:text-white border border-white/5 transition-all"
              >
                <span>Edit Hero Headline & Video</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
              </Link>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/10 to-purple-600/10">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Apple Design Standard</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Every content update made in this panel instantly reflects across the public showcase with full SEO tags and hardware-accelerated animations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
