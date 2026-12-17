import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { SEO } from '../../components/SEO';
import { subscribeContactMessages } from '../../services/contactService';
import { subscribeAllProjects, seedDefaultProjects } from '../../services/projectsService';
import { subscribeAllSkills, seedDefaultSkills } from '../../services/skillsService';
import { DEFAULT_PROFILE, subscribeProfile, saveProfile } from '../../services/profileService';
import type {
  ContactMessage,
  PortfolioProfile,
  PortfolioProject,
  PortfolioSkill,
} from '../../types/portfolio';
import { AdminToastContainer, type ToastItem } from '../../components/admin/AdminUI';
import { AdminOverviewPanel, type AdminTab } from '../../components/admin/AdminOverviewPanel';
import { AdminMessagesPanel } from '../../components/admin/AdminMessagesPanel';
import { AdminProjectsPanel } from '../../components/admin/AdminProjectsPanel';
import { AdminSkillsPanel } from '../../components/admin/AdminSkillsPanel';
import { AdminProfilePanel } from '../../components/admin/AdminProfilePanel';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Shield,
  UserCog,
  X,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { user, logout } = useAdminAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [skills, setSkills] = useState<PortfolioSkill[]>([]);
  const [profile, setProfile] = useState<PortfolioProfile>(DEFAULT_PROFILE);

  const [loadingMessages, setLoadingMessages] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingSkills, setLoadingSkills] = useState(true);
  const [firestoreError, setFirestoreError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const initialMessagesLoaded = useRef(false);
  const prevUnreadIds = useRef<Set<string>>(new Set());
  const autoSeededProjects = useRef(false);
  const autoSeededSkills = useRef(false);

  const pushToast = useCallback(
    (type: 'success' | 'error' | 'info', title: string, message?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const unsubMessages = subscribeContactMessages(
      (items) => {
        // Real-time notification when a new unread message arrives
        if (initialMessagesLoaded.current) {
          const newUnread = items.filter((m) => !m.isRead && !prevUnreadIds.current.has(m.id));
          if (newUnread.length > 0) {
            pushToast(
              'info',
              `New message from ${newUnread[0].name}`,
              newUnread[0].subject
            );
          }
        }
        prevUnreadIds.current = new Set(items.filter((m) => !m.isRead).map((m) => m.id));
        initialMessagesLoaded.current = true;
        setMessages(items);
        setLoadingMessages(false);
      },
      (err) => {
        setLoadingMessages(false);
        setFirestoreError(err.message);
        pushToast('error', 'Messages listener error', err.message);
      }
    );

    const unsubProjects = subscribeAllProjects(
      (items) => {
        setProjects(items);
        setLoadingProjects(false);
        setFirestoreError(null);
        if (items.length === 0 && !autoSeededProjects.current) {
          autoSeededProjects.current = true;
          seedDefaultProjects()
            .then((count) => pushToast('info', 'Portfolio projects synced', `Imported ${count} projects to Firestore.`))
            .catch((err) => {
              const msg = err instanceof Error ? err.message : 'Unable to initialize projects.';
              setFirestoreError(msg);
            });
        }
      },
      (err) => {
        setLoadingProjects(false);
        setFirestoreError(err.message);
        pushToast('error', 'Projects listener error', err.message);
      }
    );

    const unsubSkills = subscribeAllSkills(
      (items) => {
        setSkills(items);
        setLoadingSkills(false);
        if (items.length === 0 && !autoSeededSkills.current) {
          autoSeededSkills.current = true;
          seedDefaultSkills()
            .then((count) => pushToast('info', 'Portfolio skills synced', `Imported ${count} skills to Firestore.`))
            .catch((err) => {
              const msg = err instanceof Error ? err.message : 'Unable to initialize skills.';
              setFirestoreError(msg);
            });
        }
      },
      (err) => {
        setLoadingSkills(false);
        setFirestoreError(err.message);
        pushToast('error', 'Skills listener error', err.message);
      }
    );

    const unsubProfile = subscribeProfile(
      (prof) => {
        setProfile(prof);
      },
      (err) => {
        setFirestoreError(err.message);
        pushToast('error', 'Profile listener error', err.message);
      }
    );

    // Ensure main profile doc exists in Firestore on first admin visit
    saveProfile({}).catch(() => {});

    return () => {
      unsubMessages();
      unsubProjects();
      unsubSkills();
      unsubProfile();
    };
  }, [pushToast]);

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ size?: number }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadCount },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'profile', label: 'Profile & CV', icon: UserCog },
  ];

  const sidebarWidth = sidebarCollapsed ? '76px' : '240px';

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0F172A',
        color: '#F8FAFC',
        display: 'flex',
        fontFamily: 'var(--font-body)',
      }}
    >
      <SEO title="Admin Dashboard | Mohsin Ahmad" description="Private portfolio management dashboard." noindex={true} />
      <AdminToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Desktop Fixed Sidebar (no layout shift) */}
      <aside
        className="admin-desktop-sidebar"
        style={{
          width: sidebarWidth,
          flexShrink: 0,
          backgroundColor: '#1E293B',
          borderRight: '1px solid rgba(148, 163, 184, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.25rem 0.75rem',
          transition: 'width 0.25s ease',
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'space-between',
              padding: '0 0.4rem 1.25rem',
              borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
              marginBottom: '1rem',
            }}
          >
            {!sidebarCollapsed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={20} color="#F97316" />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.02em' }}>MOHSIN ADMIN</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              style={{
                padding: '0.4rem',
                borderRadius: '8px',
                backgroundColor: '#0F172A',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                color: '#94A3B8',
                cursor: 'pointer',
                display: 'flex',
              }}
            >
              {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.label}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: sidebarCollapsed ? 'center' : 'space-between',
                    padding: '0.72rem 0.8rem',
                    borderRadius: '10px',
                    border: 'none',
                    backgroundColor: active ? 'rgba(249, 115, 22, 0.16)' : 'transparent',
                    color: active ? '#F97316' : '#94A3B8',
                    fontWeight: active ? 700 : 500,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s, color 0.2s',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Icon size={18} />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </span>
                  {!sidebarCollapsed && typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      style={{
                        padding: '0.12rem 0.5rem',
                        borderRadius: '999px',
                        backgroundColor: '#F97316',
                        color: '#FFFFFF',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid rgba(148, 163, 184, 0.12)', paddingTop: '1rem' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              gap: '0.7rem',
              padding: '0.65rem 0.8rem',
              borderRadius: '10px',
              color: '#94A3B8',
              textDecoration: 'none',
              fontSize: '0.85rem',
            }}
          >
            <ExternalLink size={17} />
            {!sidebarCollapsed && <span>Live Portfolio</span>}
          </Link>

          <button
            type="button"
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              gap: '0.7rem',
              padding: '0.65rem 0.8rem',
              borderRadius: '10px',
              backgroundColor: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#FCA5A5',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <LogOut size={17} />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9980,
            backgroundColor: 'rgba(2, 6, 23, 0.78)',
            display: 'flex',
          }}
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div
            style={{
              width: '250px',
              backgroundColor: '#1E293B',
              height: '100%',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span style={{ fontWeight: 700, color: '#F8FAFC' }}>MOHSIN ADMIN</span>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        border: 'none',
                        backgroundColor: active ? 'rgba(249, 115, 22, 0.16)' : 'transparent',
                        color: active ? '#F97316' : '#94A3B8',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Icon size={18} />
                        <span>{item.label}</span>
                      </span>
                      {typeof item.badge === 'number' && item.badge > 0 && (
                        <span style={{ padding: '0.12rem 0.5rem', borderRadius: '999px', backgroundColor: '#F97316', color: '#FFF', fontSize: '0.72rem' }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.75rem',
                borderRadius: '10px',
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#FCA5A5',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <LogOut size={17} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <header
          style={{
            height: '64px',
            backgroundColor: '#1E293B',
            borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin menu"
              style={{
                display: 'none',
                padding: '0.45rem',
                borderRadius: '8px',
                backgroundColor: '#0F172A',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                color: '#F8FAFC',
                cursor: 'pointer',
              }}
            >
              <Menu size={18} />
            </button>
            <span style={{ fontSize: '0.88rem', color: '#94A3B8' }}>
              Signed in as <strong style={{ color: '#F8FAFC' }}>{user?.email}</strong>
            </span>
          </div>

          <span
            style={{
              fontSize: '0.75rem',
              padding: '0.28rem 0.65rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              color: '#34D399',
              fontWeight: 600,
            }}
          >
            Firestore Live
          </span>
        </header>

        <main style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', flex: 1 }}>
          {firestoreError && (
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                borderRadius: '12px',
                padding: '1rem 1.25rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                color: '#FCA5A5',
                fontSize: '0.88rem',
                lineHeight: 1.5,
              }}
            >
              <AlertTriangle size={18} color="#EF4444" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#F8FAFC' }}>Firestore Permission / Connection Error:</strong> {firestoreError}.{' '}
                Make sure you created <strong>Firestore Database</strong> in Firebase Console and published{' '}
                <code>firestore.rules</code> &amp; <code>storage.rules</code>.
              </div>
            </div>
          )}
          {activeTab === 'overview' && (
            <AdminOverviewPanel
              messages={messages}
              projects={projects}
              skills={skills}
              loading={loadingMessages || loadingProjects || loadingSkills}
              onNavigateTab={setActiveTab}
            />
          )}
          {activeTab === 'messages' && (
            <AdminMessagesPanel
              messages={messages}
              loading={loadingMessages}
              onNotify={pushToast}
            />
          )}
          {activeTab === 'projects' && (
            <AdminProjectsPanel
              projects={projects}
              loading={loadingProjects}
              onNotify={pushToast}
            />
          )}
          {activeTab === 'skills' && (
            <AdminSkillsPanel
              skills={skills}
              loading={loadingSkills}
              onNotify={pushToast}
            />
          )}
          {activeTab === 'profile' && (
            <AdminProfilePanel profile={profile} onNotify={pushToast} />
          )}
        </main>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .admin-desktop-sidebar {
            display: none !important;
          }
          .admin-mobile-menu-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
};
