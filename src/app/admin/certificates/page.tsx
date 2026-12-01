'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import MediaUploader from '@/components/admin/MediaUploader';
import MediaPickerModal from '@/components/admin/MediaPickerModal';
import { CertificateItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';
import { Plus, Edit, Trash2, ExternalLink, Award, Play, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    credentialId: '',
    credentialUrl: '',
    mediaUrl: '',
    mediaType: 'image',
    category: 'Cloud & Infrastructure',
    tags: [] as string[],
    order: 0,
  });

  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/certificates');
      if (res.ok) {
        const data = await res.json();
        setCertificates(data);
      }
    } catch {
      toast.error('Failed to load certificates.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingCert(null);
    setFormData({
      title: '',
      issuer: '',
      issueDate: '2024',
      expiryDate: '2027',
      credentialId: '',
      credentialUrl: '',
      mediaUrl: '',
      mediaType: 'image',
      category: 'Cloud & Infrastructure',
      tags: ['Cloud', 'Architecture'],
      order: certificates.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cert: CertificateItem) => {
    setEditingCert(cert);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      issueDate: cert.issueDate,
      expiryDate: cert.expiryDate || '',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      mediaUrl: cert.mediaUrl,
      mediaType: cert.mediaType || 'image',
      category: cert.category,
      tags: parseJsonArray<string>(cert.tags),
      order: cert.order,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certificate?')) return;
    try {
      const res = await fetch(`/api/certificates/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Certificate deleted.');
        fetchCerts();
      }
    } catch {
      toast.error('Failed to delete certificate.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.issuer || !formData.issueDate || !formData.mediaUrl) {
      toast.error('Please fill in title, issuer, issue date, and upload media.');
      return;
    }

    setSaving(true);
    try {
      const url = editingCert ? `/api/certificates/${editingCert.id}` : '/api/certificates';
      const method = editingCert ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(editingCert ? 'Certificate updated!' : 'Certificate created!');
        setModalOpen(false);
        fetchCerts();
      }
    } catch {
      toast.error('Error saving certificate.');
    } finally {
      setSaving(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
  };

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Certificates & Credentials"
        subtitle="Manage verified certifications, credential verification URLs, and certificate media (images/videos)."
        actionButton={
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-4 h-4" />
            <span>Add Certificate</span>
          </button>
        }
      />

      <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden">
        {loading ? (
          <div className="py-24 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
          </div>
        ) : certificates.length === 0 ? (
          <div className="py-24 text-center text-neutral-500 text-xs">No certificates found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 border-b border-white/10 text-neutral-400 font-mono uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6">Certificate</th>
                  <th className="py-4 px-6">Issuer</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Credential ID</th>
                  <th className="py-4 px-6">Media Type</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {certificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-8 rounded-lg overflow-hidden bg-black/60 border border-white/10 flex-shrink-0">
                          {cert.mediaType === 'video' ? (
                            <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-emerald-400">
                              <Play className="w-3.5 h-3.5" />
                            </div>
                          ) : (
                            <Image src={cert.mediaUrl} alt={cert.title} fill className="object-cover" />
                          )}
                        </div>
                        <span className="font-bold text-white text-sm">{cert.title}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-neutral-300 font-medium">{cert.issuer}</td>
                    <td className="py-4 px-6 font-mono text-emerald-400">{cert.category}</td>
                    <td className="py-4 px-6 font-mono text-neutral-400">{cert.credentialId || '—'}</td>
                    <td className="py-4 px-6 font-mono uppercase text-xs text-neutral-400">{cert.mediaType}</td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(cert)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-400 hover:text-white transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(cert.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-black/85 backdrop-blur-md" />
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-white/15 p-6 md:p-8 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <h2 className="text-xl font-bold">{editingCert ? 'Edit Certificate' : 'Add Certificate'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Certificate Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Issuing Authority *</label>
                  <input
                    type="text"
                    required
                    value={formData.issuer}
                    onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                    placeholder="e.g. Amazon Web Services (AWS)"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Issue Date *</label>
                  <input
                    type="text"
                    required
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Expiry / Validity</label>
                  <input
                    type="text"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    placeholder="e.g. 2027 or Lifetime"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                    <option value="DevOps & Containers">DevOps & Containers</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Security & Systems">Security & Systems</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Credential ID</label>
                  <input
                    type="text"
                    value={formData.credentialId}
                    onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                    placeholder="e.g. AWS-SAP-8924018"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Verification URL</label>
                  <input
                    type="url"
                    value={formData.credentialUrl}
                    onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-neutral-400 uppercase">Certificate Media (Image or Video Demo) *</span>
                  <button
                    type="button"
                    onClick={() => setMediaPickerOpen(true)}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-mono"
                  >
                    Select from Media Library
                  </button>
                </div>
                <MediaUploader
                  value={formData.mediaUrl}
                  mediaType={formData.mediaType}
                  onChange={(url, type) => setFormData({ ...formData, mediaUrl: url, mediaType: type })}
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Skill / Topic Tags</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Type topic tag (e.g. Kubernetes, IAM) and press Add"
                    className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs"
                    >
                      {tag}
                      <button type="button" onClick={() => removeTag(tag)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-2 shadow-lg shadow-emerald-500/25"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{editingCert ? 'Update Certificate' : 'Create Certificate'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={mediaPickerOpen}
        onClose={() => setMediaPickerOpen(false)}
        onSelect={(media) => setFormData({ ...formData, mediaUrl: media.url, mediaType: media.mediaType === 'video' ? 'video' : 'image' })}
      />
    </div>
  );
}
