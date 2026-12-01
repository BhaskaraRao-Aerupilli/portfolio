'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import MediaUploader from '@/components/admin/MediaUploader';
import { MediaFileItem } from '@/types';
import { formatBytes, formatDate } from '@/lib/utils';
import { Image as ImageIcon, Film, Trash2, Copy, Check, ExternalLink, Search, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';

export default function AdminMediaPage() {
  const [mediaList, setMediaList] = useState<MediaFileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/media');
      if (res.ok) {
        const data = await res.json();
        setMediaList(data);
      }
    } catch {
      toast.error('Failed to load media.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this media item?')) return;
    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Media file deleted.');
        fetchMedia();
      } else {
        toast.error('Failed to delete media.');
      }
    } catch {
      toast.error('Failed to delete media.');
    }
  };

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success('URL copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = mediaList.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.originalName.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || m.mediaType === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8">
      <AdminHeader
        title="Centralized Media Library"
        subtitle="Upload, preview, validate, and manage all images and video assets."
      />

      {/* Upload Zone */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10">
        <h3 className="text-sm font-bold text-white mb-4">Upload New Media Asset</h3>
        <MediaUploader
          label=""
          onChange={() => fetchMedia()}
        />
      </div>

      {/* Media Filter & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search media files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {['all', 'image', 'video'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-xl text-xs capitalize transition-all ${
                filterType === type
                  ? 'bg-blue-600 text-white font-semibold shadow-md'
                  : 'glass-panel text-neutral-400 hover:text-white'
              }`}
            >
              {type}s
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 min-h-[300px]">
        {loading ? (
          <div className="py-24 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center text-neutral-500 text-xs">No media files match your filter.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group glass-panel rounded-2xl p-3 border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between"
              >
                {/* Media Preview */}
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black/60 border border-white/5 mb-3">
                  {item.mediaType === 'video' ? (
                    <video src={item.url} controls className="w-full h-full object-cover" />
                  ) : (
                    <Image src={item.url} alt={item.originalName} fill className="object-cover" sizes="300px" />
                  )}
                </div>

                <div>
                  <p className="text-xs font-bold text-white truncate" title={item.originalName}>
                    {item.originalName}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono mt-1 mb-3">
                    <span>{formatBytes(item.size)}</span>
                    <span>{item.mediaType.toUpperCase()}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <button
                    onClick={() => handleCopy(item.url, item.id)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy URL'}</span>
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/20 text-neutral-500 hover:text-red-400 transition-colors"
                    title="Delete Asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
