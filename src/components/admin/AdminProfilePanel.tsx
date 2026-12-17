import React, { useEffect, useState } from 'react';
import type { PortfolioProfile } from '../../types/portfolio';
import {
  saveProfile,
  uploadProfileAvatar,
  uploadProfileCv,
} from '../../services/profileService';
import { FileText, Save, Upload } from 'lucide-react';

interface AdminProfilePanelProps {
  profile: PortfolioProfile;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
}

export const AdminProfilePanel: React.FC<AdminProfilePanelProps> = ({ profile, onNotify }) => {
  const [form, setForm] = useState<PortfolioProfile>(profile);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const url = await uploadProfileAvatar(file);
      setForm((p) => ({ ...p, avatarUrl: url }));
      await saveProfile({ avatarUrl: url });
      onNotify('success', 'Profile picture updated');
    } catch (err) {
      onNotify('error', 'Avatar upload failed', err instanceof Error ? err.message : undefined);
    } finally {
      setUploadingAvatar(false);
      e.target.value = '';
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    try {
      const url = await uploadProfileCv(file);
      setForm((p) => ({ ...p, cvUrl: url }));
      await saveProfile({ cvUrl: url });
      onNotify('success', 'CV / Resume PDF updated');
    } catch (err) {
      onNotify('error', 'CV upload failed', err instanceof Error ? err.message : undefined);
    } finally {
      setUploadingCv(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProfile(form);
      onNotify('success', 'Profile saved', 'Your public portfolio profile has been updated.');
    } catch (err) {
      onNotify('error', 'Save failed', err instanceof Error ? err.message : undefined);
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.7rem 0.85rem',
    borderRadius: '9px',
    backgroundColor: '#0F172A',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    color: '#F8FAFC',
    fontSize: '0.88rem',
    outline: 'none',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#F8FAFC', fontWeight: 700 }}>
          Profile & CV Management
        </h2>
        <p style={{ margin: '0.25rem 0 0', color: '#94A3B8', fontSize: '0.88rem' }}>
          Update your public bio, contact details, social links, profile picture, and CV PDF.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid rgba(148, 163, 184, 0.16)',
          borderRadius: '14px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        {/* Avatar & CV Upload Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <div
            style={{
              backgroundColor: '#0F172A',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <img
              src={form.avatarUrl}
              alt={form.fullName}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                objectFit: 'cover',
                backgroundColor: '#1E293B',
              }}
            />
            <div>
              <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#F8FAFC', marginBottom: '0.4rem' }}>
                Profile Picture
              </div>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '8px',
                  backgroundColor: '#1E293B',
                  border: '1px solid rgba(249, 115, 22, 0.45)',
                  color: '#F97316',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: uploadingAvatar ? 'wait' : 'pointer',
                }}
              >
                <Upload size={13} />
                <span>{uploadingAvatar ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarUpload}
                  disabled={uploadingAvatar}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#0F172A',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#F8FAFC', marginBottom: '0.3rem' }}>
                CV / Resume PDF
              </div>
              <a
                href={form.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: '#94A3B8',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                }}
              >
                <FileText size={14} color="#F97316" />
                <span>Preview Current CV</span>
              </a>
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                backgroundColor: '#1E293B',
                border: '1px solid rgba(249, 115, 22, 0.45)',
                color: '#F97316',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: uploadingCv ? 'wait' : 'pointer',
                flexShrink: 0,
              }}
            >
              <Upload size={13} />
              <span>{uploadingCv ? 'Uploading...' : 'Upload PDF'}</span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleCvUpload}
                disabled={uploadingCv}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              Professional Title
            </label>
            <input
              type="text"
              value={form.professionalTitle}
              onChange={(e) => setForm((p) => ({ ...p, professionalTitle: e.target.value }))}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
            Short Biography
          </label>
          <textarea
            rows={2}
            value={form.shortBio}
            onChange={(e) => setForm((p) => ({ ...p, shortBio: e.target.value }))}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
            About Section Bio
          </label>
          <textarea
            rows={3}
            value={form.aboutBio}
            onChange={(e) => setForm((p) => ({ ...p, aboutBio: e.target.value }))}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </div>

        {/* Contact & Socials */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              Public Contact Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              Phone Number
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              GitHub URL
            </label>
            <input
              type="text"
              value={form.githubUrl}
              onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.35rem' }}>
              LinkedIn URL
            </label>
            <input
              type="text"
              value={form.linkedinUrl}
              onChange={(e) => setForm((p) => ({ ...p, linkedinUrl: e.target.value }))}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.88rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.availableForHire}
              onChange={(e) => setForm((p) => ({ ...p, availableForHire: e.target.checked }))}
            />
            <span>Available for hire badge active</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.72rem 1.35rem',
              borderRadius: '10px',
              backgroundColor: '#F97316',
              border: 'none',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: saving ? 'wait' : 'pointer',
            }}
          >
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save Profile'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
