import React, { useState } from 'react';
import type { PortfolioSkill, SkillCategory } from '../../types/portfolio';
import {
  createSkill,
  deleteSkill,
  seedDefaultSkills,
  updateSkill,
  type SkillInput,
} from '../../services/skillsService';
import { ConfirmDialog } from './AdminUI';
import { SkillLogo } from '../SkillLogos';
import { Cpu, Database, Edit3, Eye, EyeOff, Plus, Trash2, X } from 'lucide-react';

interface AdminSkillsPanelProps {
  skills: PortfolioSkill[];
  loading: boolean;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
}

const EMPTY_SKILL: SkillInput = {
  number: '01',
  name: '',
  description: '',
  category: 'frontend',
  iconColor: '#F97316',
  badge: 'TECH',
  progress: 85,
  order: 1,
  enabled: true,
  iconUrl: '',
};

export const AdminSkillsPanel: React.FC<AdminSkillsPanelProps> = ({
  skills,
  loading,
  onNotify,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SkillInput>(EMPTY_SKILL);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioSkill | null>(null);

  const openCreate = () => {
    const nextOrder = skills.length + 1;
    setEditingId(null);
    setFormError(null);
    setForm({
      ...EMPTY_SKILL,
      number: String(nextOrder).padStart(2, '0'),
      order: nextOrder,
    });
    setModalOpen(true);
  };

  const openEdit = (s: PortfolioSkill) => {
    setEditingId(s.id);
    setFormError(null);
    setForm({
      number: s.number,
      name: s.name,
      description: s.description,
      category: s.category,
      iconColor: s.iconColor,
      badge: s.badge,
      progress: s.progress,
      order: s.order,
      enabled: s.enabled,
      iconUrl: s.iconUrl ?? '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!form.name.trim() || !form.description.trim()) {
      const msg = 'Skill name and description are required.';
      setFormError(msg);
      onNotify('error', 'Missing fields', msg);
      return;
    }

    const payload: SkillInput = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      badge: form.badge.trim() || form.name.trim().slice(0, 6).toUpperCase(),
      number: String(form.order).padStart(2, '0'),
      iconUrl: form.iconUrl?.trim() || '',
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateSkill(editingId, payload);
        onNotify('success', 'Skill updated', payload.name);
      } else {
        await createSkill(payload);
        onNotify('success', 'Skill added', payload.name);
      }
      setModalOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save skill.';
      setFormError(msg);
      onNotify('error', 'Save failed', msg);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleEnabled = async (s: PortfolioSkill) => {
    try {
      await updateSkill(s.id, { enabled: !s.enabled });
      onNotify('success', s.enabled ? 'Skill hidden' : 'Skill enabled', s.name);
    } catch (err) {
      onNotify('error', 'Update failed', err instanceof Error ? err.message : undefined);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await deleteSkill(deleteTarget.id);
      onNotify('success', 'Skill deleted', deleteTarget.name);
      setDeleteTarget(null);
    } catch (err) {
      onNotify('error', 'Delete failed', err instanceof Error ? err.message : undefined);
    } finally {
      setSaving(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const count = await seedDefaultSkills();
      onNotify('success', 'Skills imported', `Synced ${count} skills to Firestore.`);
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#F8FAFC', fontWeight: 700 }}>
            Skills Management
          </h2>
          <p style={{ margin: '0.25rem 0 0', color: '#94A3B8', fontSize: '0.88rem' }}>
            Add, edit, reorder, enable, or disable technical skills shown on your public portfolio.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          {skills.length === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeed}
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
              <span>{seeding ? 'Importing...' : 'Import Existing 14 Skills'}</span>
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
            <span>Add Skill</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1rem' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ height: '140px', borderRadius: '14px', backgroundColor: '#1E293B' }} />
          ))}
        </div>
      ) : skills.length === 0 ? (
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
          <Cpu size={36} style={{ marginBottom: '0.75rem' }} />
          <div style={{ color: '#F8FAFC', fontWeight: 600, marginBottom: '0.35rem' }}>
            No skills in Firestore yet
          </div>
          <div style={{ fontSize: '0.86rem' }}>
            Click &quot;Import Existing 14 Skills&quot; or &quot;Add Skill&quot; to manage them dynamically.
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
          {skills.map((s) => (
            <div
              key={s.id}
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                borderRadius: '14px',
                padding: '1.15rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                opacity: s.enabled ? 1 : 0.65,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: '#0F172A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: s.iconColor,
                      fontWeight: 700,
                      fontSize: '0.75rem',
                    }}
                  >
                    <SkillLogo id={s.id} size={26} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#F8FAFC' }}>{s.name}</div>
                    <div style={{ fontSize: '0.73rem', color: '#94A3B8', textTransform: 'uppercase' }}>
                      #{s.order} • {s.category}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#F97316' }}>{s.progress}%</span>
              </div>

              <p style={{ margin: 0, fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.45, flex: 1 }}>
                {s.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                  paddingTop: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button
                    type="button"
                    onClick={() => openEdit(s)}
                    style={{
                      padding: '0.38rem 0.65rem',
                      borderRadius: '7px',
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: '#F8FAFC',
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <Edit3 size={12} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleEnabled(s)}
                    title={s.enabled ? 'Disable skill' : 'Enable skill'}
                    style={{
                      padding: '0.38rem',
                      borderRadius: '7px',
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: s.enabled ? '#34D399' : '#94A3B8',
                      cursor: 'pointer',
                      display: 'inline-flex',
                    }}
                  >
                    {s.enabled ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(s)}
                  title="Delete skill"
                  style={{
                    padding: '0.38rem',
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
          ))}
        </div>
      )}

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
          }}
        >
          <div
            style={{
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '500px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#F8FAFC', fontWeight: 700 }}>
                {editingId ? 'Edit Skill' : 'Add New Skill'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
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
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Next.js"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Order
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as SkillCategory }))}
                    style={inputStyle}
                  >
                    <option value="frontend">Frontend</option>
                    <option value="styling">Styling</option>
                    <option value="backend">Backend</option>
                    <option value="tools">Tools</option>
                    <option value="analytics">Analytics / BI</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Proficiency (%)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={form.progress}
                    onChange={(e) => setForm((p) => ({ ...p, progress: Number(e.target.value) || 80 }))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                    Accent Color
                  </label>
                  <input
                    type="color"
                    value={form.iconColor}
                    onChange={(e) => setForm((p) => ({ ...p, iconColor: e.target.value }))}
                    style={{ ...inputStyle, padding: '0.3rem', height: '40px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Short description shown on hover..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
                  Custom Icon URL (optional)
                </label>
                <input
                  type="text"
                  value={form.iconUrl ?? ''}
                  onChange={(e) => setForm((p) => ({ ...p, iconUrl: e.target.value }))}
                  placeholder="https://..."
                  style={inputStyle}
                />
              </div>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.86rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.enabled}
                  onChange={(e) => setForm((p) => ({ ...p, enabled: e.target.checked }))}
                />
                <span>Enabled on public portfolio</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    padding: '0.62rem 1rem',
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
                    padding: '0.62rem 1.25rem',
                    borderRadius: '9px',
                    backgroundColor: '#F97316',
                    border: 'none',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    cursor: saving ? 'wait' : 'pointer',
                  }}
                >
                  {saving ? 'Saving...' : editingId ? 'Save Skill' : 'Add Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Skill?"
        description={`Remove "${deleteTarget?.name ?? ''}" from your portfolio?`}
        confirmLabel="Delete Skill"
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
