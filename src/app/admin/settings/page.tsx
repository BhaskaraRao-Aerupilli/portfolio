'use client';

import React, { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import AdminHeader from '@/components/admin/AdminHeader';
import MediaUploader from '@/components/admin/MediaUploader';
import { parseJsonArray } from '@/lib/utils';
import type { SiteSettingsData } from '@/types';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [highlights, setHighlights] = useState<string[]>([]);
  const [highlightInput, setHighlightInput] = useState('');

  const [formData, setFormData] = useState<SiteSettingsData>({
    id: 'default-settings',
    siteTitle: '',
    siteDescription: '',
    authorName: '',
    authorTitle: '',
    email: '',
    phone: '',
    location: '',
    githubUrl: '',
    linkedinUrl: '',
    twitterUrl: '',
    resumeUrl: '',
    ogImageUrl: '',
    aboutHeadline: '',
    aboutBio: '',
    aboutHighlights: '[]',
    seoKeywords: '',
    canonicalUrl: '',
    robotsIndex: true,
    enableCustomCursor: false,
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data: SiteSettingsData = await res.json();
        setFormData(data);
        setHighlights(parseJsonArray<string>(data.aboutHighlights));
      }
    } catch {
      toast.error('Failed to load settings.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          aboutHighlights: highlights,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Settings & SEO saved.');
      } else {
        toast.error(data.error || 'Failed to save settings.');
      }
    } catch {
      toast.error('Error saving settings.');
    } finally {
      setSaving(false);
    }
  };

  const addHighlight = () => {
    const val = highlightInput.trim();
    if (val) {
      setHighlights([...highlights, val]);
      setHighlightInput('');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors';
  const labelClass = 'block text-[11px] font-mono text-ink-muted uppercase tracking-wider mb-1.5';

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <AdminHeader
        title="Settings, About Me & SEO"
        subtitle="Manage profile details, About Me content, social links, and search engine metadata."
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile & Contact */}
        <section className="card-clean p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink pb-3 border-b border-hairline">
            Profile &amp; Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Author Name *</label>
              <input
                type="text"
                required
                value={formData.authorName}
                onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Professional Title *</label>
              <input
                type="text"
                required
                value={formData.authorTitle}
                onChange={(e) => setFormData({ ...formData, authorTitle: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                type="text"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Location *</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Resume URL</label>
              <input
                type="text"
                value={formData.resumeUrl || ''}
                onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub URL</label>
              <input
                type="text"
                value={formData.githubUrl || ''}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input
                type="text"
                value={formData.linkedinUrl || ''}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* About Me */}
        <section className="card-clean p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink pb-3 border-b border-hairline">
            About Me Section
          </h2>
          <div>
            <label className={labelClass}>About Headline</label>
            <input
              type="text"
              value={formData.aboutHeadline || ''}
              onChange={(e) => setFormData({ ...formData, aboutHeadline: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>About Bio</label>
            <textarea
              rows={4}
              value={formData.aboutBio || ''}
              onChange={(e) => setFormData({ ...formData, aboutBio: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Key Highlights</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={highlightInput}
                onChange={(e) => setHighlightInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addHighlight();
                  }
                }}
                placeholder="Add highlight and press Enter"
                className={inputClass}
              />
              <button
                type="button"
                onClick={addHighlight}
                className="px-3 py-2 rounded-lg border border-hairline bg-surface-secondary text-xs font-medium text-ink"
              >
                Add
              </button>
            </div>
            <div className="space-y-1.5">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-canvas border border-hairline text-xs text-ink-secondary"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => setHighlights(highlights.filter((_, idx) => idx !== i))}
                    className="text-red-500 hover:underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Metadata */}
        <section className="card-clean p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink pb-3 border-b border-hairline">
            SEO &amp; Open Graph Metadata
          </h2>
          <div>
            <label className={labelClass}>Site Title *</label>
            <input
              type="text"
              required
              value={formData.siteTitle}
              onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Meta Description *</label>
            <textarea
              rows={3}
              required
              value={formData.siteDescription}
              onChange={(e) => setFormData({ ...formData, siteDescription: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>SEO Keywords</label>
              <input
                type="text"
                value={formData.seoKeywords || ''}
                onChange={(e) => setFormData({ ...formData, seoKeywords: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Canonical Base URL</label>
              <input
                type="text"
                value={formData.canonicalUrl || ''}
                onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
                placeholder="https://yourdomain.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className={labelClass}>Open Graph Image URL</label>
            <input
              type="text"
              value={formData.ogImageUrl || ''}
              onChange={(e) => setFormData({ ...formData, ogImageUrl: e.target.value })}
              className={inputClass}
            />
            <MediaUploader
              value={formData.ogImageUrl || ''}
              mediaType="image"
              accept="image/*"
              label="Upload OG Image"
              onChange={(url) => setFormData({ ...formData, ogImageUrl: url })}
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={formData.robotsIndex ?? true}
              onChange={(e) => setFormData({ ...formData, robotsIndex: e.target.checked })}
              className="rounded border-hairline text-accent"
            />
            <span>Allow search engines to index this portfolio (robots index)</span>
          </label>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save All Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
