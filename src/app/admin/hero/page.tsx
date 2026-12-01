'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import MediaUploader from '@/components/admin/MediaUploader';
import { HeroSectionData } from '@/types';
import { Sparkles, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminHeroPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<HeroSectionData>({
    id: 'default-hero',
    badge: '',
    headline: '',
    subtext: '',
    bgVideoUrl: '',
    posterUrl: '',
    primaryCtaText: '',
    primaryCtaLink: '',
    secondaryCtaText: '',
    secondaryCtaLink: '',
  });

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hero');
      if (res.ok) {
        const data = await res.json();
        setFormData(data);
      }
    } catch {
      toast.error('Failed to load hero content.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success('Hero section updated successfully!');
      } else {
        toast.error('Failed to update hero section.');
      }
    } catch {
      toast.error('Error saving hero section.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <AdminHeader
        title="Hero Section & Ambient Media"
        subtitle="Manage the primary cinematic introduction, badge text, background video, and call-to-actions."
      />

      <form onSubmit={handleSubmit} className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-6">
        <div>
          <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Pill Badge Text</label>
          <input
            type="text"
            required
            value={formData.badge}
            onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Cinematic Headline *</label>
          <textarea
            rows={3}
            required
            value={formData.headline}
            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Subtext Overview *</label>
          <textarea
            rows={4}
            required
            value={formData.subtext}
            onChange={(e) => setFormData({ ...formData, subtext: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-xs text-neutral-300 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MediaUploader
            value={formData.bgVideoUrl || ''}
            mediaType="video"
            label="Background Video (MP4 / WebM)"
            onChange={(url) => setFormData({ ...formData, bgVideoUrl: url })}
          />

          <MediaUploader
            value={formData.posterUrl || ''}
            mediaType="image"
            label="Poster Fallback Image"
            onChange={(url) => setFormData({ ...formData, posterUrl: url })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div>
            <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Primary CTA Text</label>
            <input
              type="text"
              value={formData.primaryCtaText}
              onChange={(e) => setFormData({ ...formData, primaryCtaText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Primary CTA Link</label>
            <input
              type="text"
              value={formData.primaryCtaLink}
              onChange={(e) => setFormData({ ...formData, primaryCtaLink: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Secondary CTA Text</label>
            <input
              type="text"
              value={formData.secondaryCtaText}
              onChange={(e) => setFormData({ ...formData, secondaryCtaText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Secondary CTA Link</label>
            <input
              type="text"
              value={formData.secondaryCtaLink}
              onChange={(e) => setFormData({ ...formData, secondaryCtaLink: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-xs shadow-lg shadow-blue-500/25 transition-all"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Hero Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
}
