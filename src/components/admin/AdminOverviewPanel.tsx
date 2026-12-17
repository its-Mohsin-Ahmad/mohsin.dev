import React, { useMemo } from 'react';
import type { ContactMessage, PortfolioProject, PortfolioSkill } from '../../types/portfolio';
import {
  CheckCircle2,
  Cpu,
  FolderKanban,
  Globe,
  Mail,
  MailOpen,
  MessageSquare,
  Plus,
  UserCog,
} from 'lucide-react';

export type AdminTab = 'overview' | 'messages' | 'projects' | 'skills' | 'profile';

interface AdminOverviewPanelProps {
  messages: ContactMessage[];
  projects: PortfolioProject[];
  skills: PortfolioSkill[];
  loading: boolean;
  onNavigateTab: (tab: AdminTab) => void;
}

function toDate(ts: ContactMessage['createdAt']): Date | null {
  if (!ts) return null;
  if (ts instanceof Date) return ts;
  if (typeof (ts as { toDate?: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate();
  }
  return null;
}

export const AdminOverviewPanel: React.FC<AdminOverviewPanelProps> = ({
  messages,
  projects,
  skills,
  loading,
  onNavigateTab,
}) => {
  const unreadCount = messages.filter((m) => !m.isRead).length;
  const readCount = messages.filter((m) => m.isRead).length;
  const publishedProjects = projects.filter((p) => p.published).length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const enabledSkills = skills.filter((s) => s.enabled).length;

  // 7-day message activity
  const activityBars = useMemo(() => {
    const today = new Date();
    const days: { label: string; key: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({ label, key, count: 0 });
    }
    messages.forEach((m) => {
      const d = toDate(m.createdAt);
      if (!d) return;
      const key = d.toISOString().slice(0, 10);
      const bucket = days.find((b) => b.key === key);
      if (bucket) bucket.count += 1;
    });
    const maxCount = Math.max(1, ...days.map((d) => d.count));
    return days.map((d) => ({ ...d, pct: Math.round((d.count / maxCount) * 100) }));
  }, [messages]);

  const statCards = [
    { label: 'Total Messages', value: messages.length, icon: MessageSquare, accent: '#38BDF8' },
    { label: 'Unread Messages', value: unreadCount, icon: Mail, accent: '#F97316' },
    { label: 'Read Messages', value: readCount, icon: MailOpen, accent: '#10B981' },
    { label: 'Total Projects', value: projects.length, icon: FolderKanban, accent: '#A78BFA' },
    { label: 'Published Projects', value: publishedProjects, icon: Globe, accent: '#34D399' },
    { label: 'Total Skills', value: skills.length, icon: Cpu, accent: '#FBBF24' },
  ];

  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            style={{
              height: '112px',
              borderRadius: '14px',
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.12)',
              opacity: 0.7,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Quick Actions */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#F8FAFC', fontWeight: 700 }}>Dashboard Overview</h2>
          <p style={{ margin: '0.25rem 0 0', color: '#94A3B8', fontSize: '0.88rem' }}>
            Real-time portfolio metrics synced directly with Cloud Firestore.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          <button
            type="button"
            onClick={() => onNavigateTab('messages')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1rem',
              borderRadius: '10px',
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#F8FAFC',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Mail size={15} color="#F97316" />
            <span>Open Inbox ({unreadCount})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('projects')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1rem',
              borderRadius: '10px',
              backgroundColor: '#F97316',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Plus size={15} />
            <span>Manage Projects</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1rem',
              borderRadius: '10px',
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#F8FAFC',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <UserCog size={15} color="#94A3B8" />
            <span>Edit Profile & CV</span>
          </button>
        </div>
      </div>

      {/* 6 Analytics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem' }}>
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(148, 163, 184, 0.14)',
                borderRadius: '14px',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 500, marginBottom: '0.35rem' }}>
                  {card.label}
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#F8FAFC', lineHeight: 1.1 }}>
                  {card.value}
                </div>
              </div>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: `${card.accent}1A`,
                  border: `1px solid ${card.accent}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.accent,
                  flexShrink: 0,
                }}
              >
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row: Message Activity + Project & Skill Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {/* 7-Day Message Activity Chart */}
        <div
          style={{
            backgroundColor: '#1E293B',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            borderRadius: '14px',
            padding: '1.35rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#F8FAFC' }}>
              Message Activity (Last 7 Days)
            </h3>
            <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Live Firestore</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.75rem', height: '140px', paddingTop: '1rem' }}>
            {activityBars.map((bar) => (
              <div
                key={bar.key}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.45rem',
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>{bar.count}</span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: '34px',
                    height: `${Math.max(8, bar.pct)}%`,
                    borderRadius: '6px 6px 2px 2px',
                    background:
                      bar.count > 0
                        ? 'linear-gradient(180deg, #FB923C 0%, #F97316 100%)'
                        : 'rgba(148, 163, 184, 0.18)',
                    transition: 'height 0.4s ease',
                  }}
                />
                <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project & Skill Breakdown */}
        <div
          style={{
            backgroundColor: '#1E293B',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            borderRadius: '14px',
            padding: '1.35rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#F8FAFC' }}>
            Portfolio Content Breakdown
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                <span style={{ color: '#94A3B8' }}>Published Projects</span>
                <span style={{ color: '#F8FAFC', fontWeight: 600 }}>
                  {publishedProjects} / {projects.length}
                </span>
              </div>
              <div style={{ height: '8px', borderRadius: '999px', backgroundColor: '#0F172A', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${projects.length ? (publishedProjects / projects.length) * 100 : 0}%`,
                    backgroundColor: '#10B981',
                    borderRadius: '999px',
                  }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                <span style={{ color: '#94A3B8' }}>Featured Projects</span>
                <span style={{ color: '#F8FAFC', fontWeight: 600 }}>
                  {featuredProjects} / {projects.length}
                </span>
              </div>
              <div style={{ height: '8px', borderRadius: '999px', backgroundColor: '#0F172A', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${projects.length ? (featuredProjects / projects.length) * 100 : 0}%`,
                    backgroundColor: '#F97316',
                    borderRadius: '999px',
                  }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                <span style={{ color: '#94A3B8' }}>Active Skills</span>
                <span style={{ color: '#F8FAFC', fontWeight: 600 }}>
                  {enabledSkills} / {skills.length}
                </span>
              </div>
              <div style={{ height: '8px', borderRadius: '999px', backgroundColor: '#0F172A', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${skills.length ? (enabledSkills / skills.length) * 100 : 0}%`,
                    backgroundColor: '#38BDF8',
                    borderRadius: '999px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Messages & Recent Projects */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
        <div
          style={{
            backgroundColor: '#1E293B',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            borderRadius: '14px',
            padding: '1.35rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#F8FAFC' }}>Recent Messages</h3>
            <button
              type="button"
              onClick={() => onNavigateTab('messages')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#F97316',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View All
            </button>
          </div>

          {messages.length === 0 ? (
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: 0 }}>
              No contact messages received yet.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => onNavigateTab('messages')}
                  style={{
                    padding: '0.8rem',
                    borderRadius: '10px',
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#F8FAFC' }}>{msg.name}</div>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#94A3B8',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {msg.subject}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      backgroundColor: msg.isRead ? 'rgba(16, 185, 129, 0.14)' : 'rgba(249, 115, 22, 0.16)',
                      color: msg.isRead ? '#34D399' : '#F97316',
                      flexShrink: 0,
                    }}
                  >
                    {msg.isRead ? 'Read' : 'Unread'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            backgroundColor: '#1E293B',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            borderRadius: '14px',
            padding: '1.35rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#F8FAFC' }}>Recent Projects</h3>
            <button
              type="button"
              onClick={() => onNavigateTab('projects')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#F97316',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Manage
            </button>
          </div>

          {projects.length === 0 ? (
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: 0 }}>
              No Firestore projects yet. Open Projects tab to add or import your portfolio projects.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {projects.slice(0, 4).map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => onNavigateTab('projects')}
                  style={{
                    padding: '0.8rem',
                    borderRadius: '10px',
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#F8FAFC' }}>{proj.title}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{proj.category}</div>
                  </div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.74rem',
                      color: proj.published ? '#34D399' : '#94A3B8',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={13} />
                    {proj.published ? 'Published' : 'Draft'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
