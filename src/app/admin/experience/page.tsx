'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from '@/components/admin/AdminHeader';
import { ExperienceItem } from '@/types';
import { parseJsonArray } from '@/lib/utils';
import { Plus, Edit, Trash2, Briefcase, X, Loader2, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminExperiencePage() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ExperienceItem | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    role: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    description: '',
    achievements: [] as string[],
    order: 0,
  });

  const [achInput, setAchInput] = useState('');

  useEffect(() => {
    fetchExp();
  }, []);

  const fetchExp = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/experience');
      if (res.ok) {
        const data = await res.json();
        setExperience(data);
      }
    } catch {
      toast.error('Failed to load experience.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      role: '',
      company: '',
      location: 'San Francisco, CA',
      startDate: '2023',
      endDate: 'Present',
      isCurrent: true,
      description: '',
      achievements: [],
      order: experience.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: ExperienceItem) => {
    setEditingItem(item);
    setFormData({
      role: item.role,
      company: item.company,
      location: item.location || '',
      startDate: item.startDate,
      endDate: item.endDate || '',
      isCurrent: item.isCurrent,
      description: item.description,
      achievements: parseJsonArray<string>(item.achievements),
      order: item.order,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this experience entry?')) return;
    try {
      const res = await fetch(`/api/experience/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Experience deleted.');
        fetchExp();
      }
    } catch {
      toast.error('Failed to delete experience.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.role || !formData.company || !formData.startDate || !formData.description) {
      toast.error('Role, company, start date, and description are required.');
      return;
    }

    setSaving(true);
    try {
      const url = editingItem ? `/api/experience/${editingItem.id}` : '/api/experience';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(editingItem ? 'Experience updated!' : 'Experience created!');
        setModalOpen(false);
        fetchExp();
      }
    } catch {
      toast.error('Error saving experience.');
    } finally {
      setSaving(false);
    }
  };

  const addAchievement = () => {
    if (achInput.trim() && !formData.achievements.includes(achInput.trim())) {
      setFormData({ ...formData, achievements: [...formData.achievements, achInput.trim()] });
      setAchInput('');
    }
  };

  const removeAchievement = (ach: string) => {
    setFormData({ ...formData, achievements: formData.achievements.filter((a) => a !== ach) });
  };

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Experience & Career Timeline"
        subtitle="Manage leadership positions, company milestones, and architectural accomplishments."
        actionButton={
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-blue-500/25"
          >
            <Plus className="w-4 h-4" />
            <span>Add Experience</span>
          </button>
        }
      />

      <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden">
        {loading ? (
          <div className="py-24 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : experience.length === 0 ? (
          <div className="py-24 text-center text-neutral-500 text-xs">No experience entries found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 border-b border-white/10 text-neutral-400 font-mono uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6">Role & Company</th>
                  <th className="py-4 px-6">Duration</th>
                  <th className="py-4 px-6">Current</th>
                  <th className="py-4 px-6">Order</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {experience.map((item) => (
                  <tr key={item.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-bold text-white text-sm">{item.role}</p>
                        <p className="text-neutral-400 text-xs">{item.company} {item.location ? `• ${item.location}` : ''}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-neutral-300">
                      {item.startDate} — {item.isCurrent ? 'Present' : item.endDate}
                    </td>
                    <td className="py-4 px-6">
                      {item.isCurrent ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold">
                          Active Role
                        </span>
                      ) : (
                        <span className="text-neutral-500">—</span>
                      )}
                    </td>
                    <td className="py-4 px-6 font-mono text-neutral-400">{item.order}</td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-blue-400 hover:text-white transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-white/15 p-6 md:p-8 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <h2 className="text-xl font-bold">{editingItem ? 'Edit Experience' : 'Add Experience'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full bg-white/10 text-neutral-300">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Job Role *</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Staff Software Engineer"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Synthetix Labs"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Start Date *</label>
                  <input
                    type="text"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    placeholder="e.g. 2023"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">End Date</label>
                  <input
                    type="text"
                    disabled={formData.isCurrent}
                    value={formData.isCurrent ? 'Present' : formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-white/5 border border-white/10">
                <input
                  type="checkbox"
                  checked={formData.isCurrent}
                  onChange={(e) => setFormData({ ...formData, isCurrent: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-0"
                />
                <span className="text-xs text-white font-medium">Currently working in this position</span>
              </label>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Role Overview & Responsibilities *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Summarize core scope of architectural leadership..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-2">Key Impacts / Achievements</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={achInput}
                    onChange={(e) => setAchInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addAchievement();
                      }
                    }}
                    placeholder="e.g. Reduced p99 API response latencies by 64% through WASM..."
                    className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={addAchievement}
                    className="px-4 py-2 rounded-xl bg-white/10 text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>
                <div className="space-y-1.5">
                  {formData.achievements.map((ach, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-2 p-2 rounded-lg bg-white/5 border border-white/5 text-xs text-neutral-300"
                    >
                      <span>• {ach}</span>
                      <button type="button" onClick={() => removeAchievement(ach)} className="text-neutral-500 hover:text-red-400">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/5 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
                >
                  {saving ? 'Saving...' : editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
