'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Github,
  Star,
  Image as ImageIcon,
  X,
  Loader2,
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';
import AdminHeader from '@/components/admin/AdminHeader';
import MediaUploader from '@/components/admin/MediaUploader';
import MediaPickerModal from '@/components/admin/MediaPickerModal';
import Badge from '@/components/ui/Badge';
import { parseJsonArray } from '@/lib/utils';
import type { ProjectItem, GalleryMediaItem, MediaFileItem } from '@/types';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    longDescription: '',
    problemStatement: '',
    solution: '',
    architecture: '',
    features: [] as string[],
    challenges: '',
    contribution: '',
    category: 'Machine Learning',
    coverMediaUrl: '',
    coverMediaType: 'image' as 'image' | 'video',
    galleryMedia: [] as GalleryMediaItem[],
    techStack: [] as string[],
    liveUrl: '',
    githubUrl: '',
    isFeatured: false,
    status: 'PUBLISHED' as 'DRAFT' | 'PUBLISHED',
    order: 0,
  });

  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch {
      toast.error('Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      subtitle: '',
      description: '',
      longDescription: '',
      problemStatement: '',
      solution: '',
      architecture: '',
      features: [],
      challenges: '',
      contribution: '',
      category: 'Machine Learning',
      coverMediaUrl: '',
      coverMediaType: 'image',
      galleryMedia: [],
      techStack: ['Python', 'Next.js', 'TypeScript'],
      liveUrl: '',
      githubUrl: '',
      isFeatured: false,
      status: 'DRAFT',
      order: projects.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (project: ProjectItem) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      subtitle: project.subtitle || '',
      description: project.description,
      longDescription: project.longDescription || '',
      problemStatement: project.problemStatement || '',
      solution: project.solution || '',
      architecture: project.architecture || '',
      features: parseJsonArray<string>(project.features),
      challenges: project.challenges || '',
      contribution: project.contribution || '',
      category: project.category,
      coverMediaUrl: project.coverMediaUrl,
      coverMediaType: (project.coverMediaType as 'image' | 'video') || 'image',
      galleryMedia: parseJsonArray<GalleryMediaItem>(project.galleryMedia),
      techStack: parseJsonArray<string>(project.techStack),
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      isFeatured: project.isFeatured,
      status: (project.status as 'DRAFT' | 'PUBLISHED') || 'PUBLISHED',
      order: project.order,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Project deleted.');
        fetchProjects();
      } else {
        toast.error('Failed to delete project.');
      }
    } catch {
      toast.error('Failed to delete project.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.coverMediaUrl) {
      toast.error('Title, description, and cover media are required.');
      return;
    }

    setSaving(true);
    try {
      const url = editingProject ? `/api/projects/${editingProject.id}` : '/api/projects';
      const method = editingProject ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(editingProject ? 'Project updated.' : 'Project created.');
        setModalOpen(false);
        fetchProjects();
      } else {
        toast.error(data.error || 'Failed to save project.');
      }
    } catch {
      toast.error('Error saving project.');
    } finally {
      setSaving(false);
    }
  };

  const addTechTag = () => {
    const t = techInput.trim();
    if (t && !formData.techStack.includes(t)) {
      setFormData({ ...formData, techStack: [...formData.techStack, t] });
      setTechInput('');
    }
  };

  const addFeature = () => {
    const f = featureInput.trim();
    if (f) {
      setFormData({ ...formData, features: [...formData.features, f] });
      setFeatureInput('');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2 rounded-lg bg-canvas border border-hairline text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors';
  const labelClass = 'block text-[11px] font-mono text-ink-muted uppercase tracking-wider mb-1.5';

  return (
    <div className="space-y-6 max-w-6xl">
      <AdminHeader
        title="Projects"
        subtitle="Manage portfolio projects, case-study sections, and draft/published visibility."
        actionButton={
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:opacity-90 text-white text-xs font-medium transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        }
      />

      {loading ? (
        <div className="py-24 flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-accent animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="card-clean p-12 text-center text-sm text-ink-muted">
          No projects found. Click &ldquo;Add Project&rdquo; to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const techList = parseJsonArray<string>(project.techStack);
            return (
              <div key={project.id} className="card-clean overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] w-full bg-surface-secondary border-b border-hairline">
                    {project.coverMediaType === 'video' ? (
                      <video
                        src={project.coverMediaUrl}
                        muted
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={project.coverMediaUrl}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="400px"
                      />
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                          project.status === 'DRAFT'
                            ? 'bg-amber-500/90 text-black'
                            : 'bg-emerald-600/90 text-white'
                        }`}
                      >
                        {project.status || 'PUBLISHED'}
                      </span>
                      {project.isFeatured && (
                        <span className="px-2 py-0.5 rounded bg-accent text-white text-[10px] font-mono inline-flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 fill-current" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-mono text-accent mb-1">{project.category}</p>
                    <h3 className="text-base font-semibold text-ink line-clamp-1 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-ink-muted line-clamp-2 mb-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {techList.slice(0, 4).map((t) => (
                        <Badge key={t} className="text-[10px] px-2 py-0.5">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-hairline flex items-center justify-between bg-surface-secondary/40">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}${project.status === 'DRAFT' ? '?preview=1' : ''}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs text-accent hover:underline font-medium"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </Link>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-ink"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-ink"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(project)}
                      aria-label={`Edit ${project.title}`}
                      className="p-1.5 rounded-lg hover:bg-surface-secondary text-ink-secondary hover:text-ink transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
                      aria-label={`Delete ${project.title}`}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto card-clean p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-hairline">
              <h2 className="text-lg font-semibold text-ink">
                {editingProject ? 'Edit Project & Case Study' : 'New Project'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-surface-secondary text-ink-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Visibility Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as 'DRAFT' | 'PUBLISHED' })
                    }
                    className={inputClass}
                  >
                    <option value="PUBLISHED">Published</option>
                    <option value="DRAFT">Draft (Preview only)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Display Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className={inputClass}
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="rounded border-hairline text-accent"
                    />
                    <span>Featured Project</span>
                  </label>
                </div>
              </div>

              <div>
                <label className={labelClass}>Subtitle</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Short Description (Card Summary) *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Project Overview (Case Study)</label>
                <textarea
                  rows={3}
                  value={formData.longDescription}
                  onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Problem Statement</label>
                  <textarea
                    rows={3}
                    value={formData.problemStatement}
                    onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Solution</label>
                  <textarea
                    rows={3}
                    value={formData.solution}
                    onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>System Architecture</label>
                <textarea
                  rows={3}
                  value={formData.architecture}
                  onChange={(e) => setFormData({ ...formData, architecture: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Challenges</label>
                  <textarea
                    rows={3}
                    value={formData.challenges}
                    onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Individual Contribution</label>
                  <textarea
                    rows={3}
                    value={formData.contribution}
                    onChange={(e) => setFormData({ ...formData, contribution: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Cover Media */}
              <div className="p-4 rounded-xl bg-canvas border border-hairline space-y-3">
                <div className="flex items-center justify-between">
                  <label className={labelClass + ' mb-0'}>Cover Media URL *</label>
                  <button
                    type="button"
                    onClick={() => setMediaPickerOpen(true)}
                    className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Choose from Media Library</span>
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={formData.coverMediaUrl}
                  onChange={(e) => setFormData({ ...formData, coverMediaUrl: e.target.value })}
                  placeholder="https://... or /uploads/..."
                  className={inputClass}
                />
                <MediaUploader
                  value={formData.coverMediaUrl}
                  mediaType={formData.coverMediaType}
                  accept="image/*,video/*"
                  label="Upload Cover Media"
                  onChange={(url, type) =>
                    setFormData({
                      ...formData,
                      coverMediaUrl: url,
                      coverMediaType: type,
                    })
                  }
                />
              </div>

              {/* Features */}
              <div>
                <label className={labelClass}>Key Features</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                    placeholder="Add a key feature and press Enter"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="px-3 py-2 rounded-lg border border-hairline bg-surface-secondary text-xs font-medium text-ink"
                  >
                    Add
                  </button>
                </div>
                <div className="space-y-1.5">
                  {formData.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-canvas border border-hairline text-xs text-ink-secondary"
                    >
                      <span>{feat}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            features: formData.features.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-red-500 hover:underline text-[11px]"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <label className={labelClass}>Technology Stack</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTechTag();
                      }
                    }}
                    placeholder="Add technology (e.g., Python)"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={addTechTag}
                    className="px-3 py-2 rounded-lg border border-hairline bg-surface-secondary text-xs font-medium text-ink"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-secondary border border-hairline text-xs font-mono text-ink"
                    >
                      {tech}
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            techStack: formData.techStack.filter((t) => t !== tech),
                          })
                        }
                        className="text-ink-muted hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    type="text"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Live Demo URL</label>
                  <input
                    type="text"
                    value={formData.liveUrl}
                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-hairline text-xs font-medium text-ink-secondary hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-accent text-white text-xs font-medium hover:opacity-90 disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingProject ? 'Save Changes' : 'Create Project'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={mediaPickerOpen}
        onClose={() => setMediaPickerOpen(false)}
        onSelect={(item: MediaFileItem) => {
          setFormData({
            ...formData,
            coverMediaUrl: item.url,
            coverMediaType: item.mediaType === 'video' ? 'video' : 'image',
          });
          setMediaPickerOpen(false);
        }}
      />
    </div>
  );
}
