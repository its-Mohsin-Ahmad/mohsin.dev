import React, { useState } from 'react';
import type { PortfolioProject } from '../../types/portfolio';
import {
  createProject,
  deleteProject,
  seedDefaultProjects,
  updateProject,
  uploadProjectImage,
  type ProjectInput,
} from '../../services/projectsService';
import { ConfirmDialog } from './AdminUI';
import {
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

interface AdminProjectsPanelProps {
  projects: PortfolioProject[];
  loading: boolean;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
}

const EMPTY_FORM: ProjectInput = {
  number: '01',
  title: '',
  subtitle: '',
  category: 'WEB APP',
  description: '',
  liveUrl: '',
  githubUrl: '',
  image: '',
  galleryImages: [],
  tags: [],
  featured: false,
  published: true,
  order: 1,
};

export const AdminProjectsPanel: React.FC<AdminProjectsPanelProps> = ({
  projects,
  loading,
  onNotify,
}) => {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectInput>(EMPTY_FORM);
  const [tagsText, setTagsText] = useState('');
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProject | null>(null);

  const filtered = projects.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const openCreate = () => {
    const nextOrder = projects.length + 1;
    setEditingId(null);
    setFormError(null);
    setForm({
      ...EMPTY_FORM,
      number: String(nextOrder).padStart(2, '0'),
      order: nextOrder,
    });
    setTagsText('');
    setModalOpen(true);
  };

  const openEdit = (p: PortfolioProject) => {
    setEditingId(p.id);
    setFormError(null);
    setForm({
      number: p.number,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      description: p.description,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl ?? '',
      image: p.image,
      galleryImages: p.galleryImages ?? [],
      tags: p.tags,
      featured: p.featured,
      published: p.published,
      order: p.order,
    });
    setTagsText(p.tags.join(', '));
    setModalOpen(true);
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumb(true);
    try {
      const url = await uploadProjectImage(file, 'thumbnails');
      setForm((prev) => ({ ...prev, image: url }));
      onNotify('success', 'Thumbnail uploaded');
    } catch (err) {
      onNotify('error', 'Upload failed', err instanceof Error ? err.message : undefined);
    } finally {
      setUploadingThumb(false);
      e.target.value = '';
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    try {
      const urls = await Promise.all(files.map((f) => uploadProjectImage(f, 'gallery')));
      setForm((prev) => ({
        ...prev,
        galleryImages: [...(prev.galleryImages ?? []), ...urls],
      }));
      onNotify('success', `Uploaded ${urls.length} gallery image(s)`);
    } catch (err) {
      onNotify('error', 'Gallery upload failed', err instanceof Error ? err.message : undefined);
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!form.title.trim() || !form.description.trim()) {
      const msg = 'Project title and description are required.';
      setFormError(msg);
      onNotify('error', 'Missing required fields', msg);
      return;
    }

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const normalizeUrl = (val: string) => {
      const trimmed = val.trim();
      if (!trimmed) return '';
      if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) return trimmed;
      return `https://${trimmed}`;
    };

    const payload: ProjectInput = {
      ...form,
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || form.category.trim(),
      category: form.category.trim() || 'WEB APP',
      description: form.description.trim(),
      liveUrl: normalizeUrl(form.liveUrl),
      githubUrl: normalizeUrl(form.githubUrl ?? ''),
      image: form.image.trim() || '/assets/projects/be-careful.png',
      tags: parsedTags,
      number: String(form.order).padStart(2, '0'),
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateProject(editingId, payload);
        onNotify('success', 'Project updated', `${payload.title} saved to Firestore.`);
      } else {
        await createProject(payload);
        onNotify('success', 'Project created', `${payload.title} is now live.`);
      }
      setModalOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save project.';
      setFormError(msg);
      onNotify('error', 'Save failed', msg);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (p: PortfolioProject) => {
    try {
      await updateProject(p.id, { published: !p.published });
      onNotify('success', p.published ? 'Project unpublished' : 'Project published', p.title);
    } catch (err) {
      onNotify('error', 'Update failed', err instanceof Error ? err.message : undefined);
    }
  };

  const handleToggleFeatured = async (p: PortfolioProject) => {
    try {
      await updateProject(p.id, { featured: !p.featured });
      onNotify('success', p.featured ? 'Removed from featured' : 'Marked as featured', p.title);
    } catch (err) {
      onNotify('error', 'Update failed', err instanceof Error ? err.message : undefined);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await deleteProject(deleteTarget.id);
      onNotify('success', 'Project deleted', deleteTarget.title);
      setDeleteTarget(null);
    } catch (err) {
      onNotify('error', 'Delete failed', err instanceof Error ? err.message : undefined);
    } finally {
      setSaving(false);
    }
  };

  const handleSeedProjects = async () => {
    setSeeding(true);
    try {
      const count = await seedDefaultProjects();
      onNotify('success', 'Projects imported', `Synced ${count} portfolio projects to Firestore.`);
    } catch (err) {
      onNotify('error', 'Import failed', err instanceof Error ? err.message : undefined);
    } finally {
      setSeeding(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.68rem 0.85rem',
    borderRadius: '9px',
    backgroundColor: '#0F172A',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    color: '#F8FAFC',
    fontSize: '0.88rem',
    outline: 'none',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header & Actions */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#F8FAFC', fontWeight: 700 }}>
            Projects Management
          </h2>
          <p style={{ margin: '0.25rem 0 0', color: '#94A3B8', fontSize: '0.88rem' }}>
            Create, edit, publish, reorder, and upload media for your live portfolio.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          {projects.length === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedProjects}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.62rem 1rem',
                borderRadius: '10px',
                backgroundColor: '#1E293B',
                border: '1px solid rgba(249, 115, 22, 0.4)',
                color: '#F97316',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: seeding ? 'wait' : 'pointer',
              }}
            >
              <Database size={15} />
              <span>{seeding ? 'Importing...' : 'Import Existing 12 Projects'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.62rem 1.05rem',
              borderRadius: '10px',
              backgroundColor: '#F97316',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Plus size={16} />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ position: 'relative', maxWidth: '380px' }}>
        <Search
          size={16}
          color="#94A3B8"
          style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects by title, category, or tag..."
          style={{
            width: '100%',
            padding: '0.65rem 0.85rem 0.65rem 2.4rem',
            borderRadius: '10px',
            backgroundColor: '#1E293B',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            color: '#F8FAFC',
            fontSize: '0.86rem',
            outline: 'none',
          }}
        />
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ height: '240px', borderRadius: '14px', backgroundColor: '#1E293B' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            backgroundColor: '#1E293B',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            padding: '3rem 1.5rem',
            textAlign: 'center',
            color: '#94A3B8',
          }}
        >
          <FolderKanban size={36} style={{ marginBottom: '0.75rem' }} />
          <div style={{ color: '#F8FAFC', fontWeight: 600, marginBottom: '0.35rem' }}>
            No projects in Firestore yet
          </div>
          <div style={{ fontSize: '0.86rem' }}>
            Click &quot;Import Existing 12 Projects&quot; or &quot;Add Project&quot; to get started.
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.15rem' }}>
          {filtered.map((proj) => (
            <div
              key={proj.id}
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                borderRadius: '14px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', height: '155px', backgroundColor: '#0F172A' }}>
                {proj.image && (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
                <div
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    left: '0.65rem',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(15, 23, 42, 0.88)',
                    color: '#F8FAFC',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  #{proj.order} • {proj.category}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    right: '0.65rem',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    backgroundColor: proj.published ? 'rgba(16, 185, 129, 0.2)' : 'rgba(148, 163, 184, 0.2)',
                    color: proj.published ? '#34D399' : '#CBD5E1',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                >
                  {proj.published ? 'Published' : 'Draft'}
                </div>
              </div>

              <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#F8FAFC' }}>{proj.title}</h3>
                  <p
                    style={{
                      margin: '0.35rem 0 0',
                      fontSize: '0.82rem',
                      color: '#94A3B8',
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {proj.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 'auto' }}>
                  {proj.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.18rem 0.5rem',
                        borderRadius: '6px',
                        backgroundColor: '#0F172A',
                        color: '#CBD5E1',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                    paddingTop: '0.75rem',
                    marginTop: '0.35rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      onClick={() => openEdit(proj)}
                      title="Edit"
                      style={{
                        padding: '0.42rem 0.65rem',
                        borderRadius: '7px',
                        backgroundColor: '#0F172A',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#F8FAFC',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.76rem',
                      }}
                    >
                      <Edit3 size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(proj)}
                      title={proj.published ? 'Unpublish' : 'Publish'}
                      style={{
                        padding: '0.42rem',
                        borderRadius: '7px',
                        backgroundColor: '#0F172A',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: proj.published ? '#34D399' : '#94A3B8',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      {proj.published ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(proj)}
                      title="Toggle Featured"
                      style={{
                        padding: '0.42rem',
                        borderRadius: '7px',
                        backgroundColor: '#0F172A',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: proj.featured ? '#F97316' : '#64748B',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      <Star size={14} fill={proj.featured ? '#F97316' : 'none'} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Live Demo"
                        style={{
                          padding: '0.42rem',
                          borderRadius: '7px',
                          backgroundColor: '#0F172A',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                          color: '#94A3B8',
                          display: 'inline-flex',
                        }}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(proj)}
                      title="Delete Project"
                      style={{
                        padding: '0.42rem',
                        borderRadius: '7px',
                        backgroundColor: 'rgba(239, 68, 68, 0.14)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#FCA5A5',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9990,
            backgroundColor: 'rgba(2, 6, 23, 0.8)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '640px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#F8FAFC', fontWeight: 700 }}>
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {formError && (
                <div
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid rgba(239, 68, 68, 0.4)',
                    color: '#FCA5A5',
                    fontSize: '0.84rem',
                  }}
                >
                  {formError}
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. NOTESHARE"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.order}
                    onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) || 1 }))}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
                    placeholder="e.g. University Resource Platform"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="e.g. FULL STACK"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Describe the project, key features, and impact..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Live Demo URL
                  </label>
                  <input
                    type="text"
                    value={form.liveUrl}
                    onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
                    placeholder="https://..."
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    GitHub Repository URL
                  </label>
                  <input
                    type="text"
                    value={form.githubUrl ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                    placeholder="https://github.com/..."
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Technologies Used (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="React, TypeScript, Tailwind CSS, PostgreSQL"
                  style={inputStyle}
                />
              </div>

              {/* Thumbnail Upload */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Thumbnail Image (URL or Firebase Storage Upload)
                </label>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                    placeholder="https://... or upload image"
                    style={inputStyle}
                  />
                  <label
                    style={{
                      padding: '0.68rem 0.95rem',
                      borderRadius: '9px',
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(249, 115, 22, 0.45)',
                      color: '#F97316',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: uploadingThumb ? 'wait' : 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Upload size={14} />
                    <span>{uploadingThumb ? 'Uploading...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbUpload}
                      disabled={uploadingThumb}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>

              {/* Additional Gallery Images */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Additional Project Images ({form.galleryImages?.length ?? 0})
                </label>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.55rem 0.9rem',
                    borderRadius: '8px',
                    backgroundColor: '#0F172A',
                    border: '1px dashed rgba(148, 163, 184, 0.35)',
                    color: '#CBD5E1',
                    fontSize: '0.8rem',
                    cursor: uploadingGallery ? 'wait' : 'pointer',
                  }}
                >
                  <Upload size={14} />
                  <span>{uploadingGallery ? 'Uploading...' : 'Upload Additional Images'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    disabled={uploadingGallery}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                  />
                  <span>Published on public portfolio</span>
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                  />
                  <span>Featured project</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    padding: '0.65rem 1rem',
                    borderRadius: '9px',
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    color: '#F8FAFC',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: '0.65rem 1.25rem',
                    borderRadius: '9px',
                    backgroundColor: '#F97316',
                    border: 'none',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    cursor: saving ? 'wait' : 'pointer',
                  }}
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project?"
        description={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? It will be removed from your public portfolio immediately.`}
        confirmLabel="Delete Project"
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
