'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import { ContactMessageItem } from '@/types';
import { formatDate } from '@/lib/utils';
import { Mail, MailOpen, Trash2, CheckCircle2, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact');
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch {
      toast.error('Failed to load messages.');
    } finally {
      setLoading(false);
    }
  };

  const toggleReadStatus = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isRead: !currentStatus }),
      });

      if (res.ok) {
        toast.success(currentStatus ? 'Marked as unread' : 'Marked as read');
        fetchMessages();
      }
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    try {
      const res = await fetch(`/api/contact?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Message deleted.');
        fetchMessages();
      }
    } catch {
      toast.error('Failed to delete message.');
    }
  };

  const filtered = messages.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    (m.subject && m.subject.toLowerCase().includes(search.toLowerCase())) ||
    m.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Contact Messages & Inquiries"
        subtitle="Manage submissions received from the public portfolio contact form."
      />

      <div className="relative w-full sm:w-80">
        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          placeholder="Search inquiries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-24 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center text-neutral-500 text-xs glass-panel rounded-3xl p-6">
            No inquiries found.
          </div>
        ) : (
          filtered.map((msg) => (
            <div
              key={msg.id}
              className={`p-6 rounded-3xl border transition-all ${
                msg.isRead
                  ? 'glass-panel border-white/5 opacity-80'
                  : 'glass-panel border-blue-500/30 bg-blue-600/5 shadow-lg'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm ${
                    msg.isRead ? 'bg-white/5 text-neutral-400' : 'bg-blue-600/20 text-blue-400'
                  }`}>
                    {msg.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-sm">{msg.name}</h4>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <a href={`mailto:${msg.email}`} className="text-xs text-blue-400 hover:underline">
                      {msg.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-neutral-500 font-mono">{formatDate(msg.createdAt)}</span>
                  <button
                    onClick={() => toggleReadStatus(msg.id, msg.isRead)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                    title={msg.isRead ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    {msg.isRead ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {msg.subject && (
                <div className="text-xs font-semibold text-blue-300 mb-2">
                  Subject: {msg.subject}
                </div>
              )}

              <p className="text-neutral-300 text-xs md:text-sm leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
