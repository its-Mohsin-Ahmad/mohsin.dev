import React, { useMemo, useState } from 'react';
import type { ContactMessage } from '../../types/portfolio';
import { deleteContactMessage, markMessageReadStatus } from '../../services/contactService';
import { ConfirmDialog } from './AdminUI';
import {
  ChevronLeft,
  ChevronRight,
  Inbox,
  Mail,
  MailOpen,
  Reply,
  Search,
  Trash2,
} from 'lucide-react';

interface AdminMessagesPanelProps {
  messages: ContactMessage[];
  loading: boolean;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
}

const PAGE_SIZE = 10;

function formatTimestamp(ts: ContactMessage['createdAt']): string {
  if (!ts) return 'Just now';
  const d =
    ts instanceof Date
      ? ts
      : typeof (ts as { toDate?: () => Date }).toDate === 'function'
        ? (ts as { toDate: () => Date }).toDate()
        : null;
  if (!d) return 'Just now';
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getTimeMs(ts: ContactMessage['createdAt']): number {
  if (!ts) return 0;
  if (ts instanceof Date) return ts.getTime();
  if (typeof (ts as { toDate?: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate().getTime();
  }
  return 0;
}

export const AdminMessagesPanel: React.FC<AdminMessagesPanelProps> = ({
  messages,
  loading,
  onNotify,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [busy, setBusy] = useState(false);

  const filteredMessages = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = messages.filter((m) => {
      if (filter === 'unread' && m.isRead) return false;
      if (filter === 'read' && !m.isRead) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const diff = getTimeMs(b.createdAt) - getTimeMs(a.createdAt);
      return sortOrder === 'newest' ? diff : -diff;
    });
  }, [messages, search, filter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredMessages.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedMessages = filteredMessages.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const selectedMessage =
    messages.find((m) => m.id === selectedId) || pagedMessages[0] || null;

  const handleToggleRead = async (msg: ContactMessage, nextRead: boolean) => {
    try {
      await markMessageReadStatus(msg.id, nextRead);
      onNotify('success', nextRead ? 'Marked as read' : 'Marked as unread');
    } catch (err) {
      onNotify('error', 'Failed to update message', err instanceof Error ? err.message : undefined);
    }
  };

  const handleSelectMessage = async (msg: ContactMessage) => {
    setSelectedId(msg.id);
    if (!msg.isRead) {
      try {
        await markMessageReadStatus(msg.id, true);
      } catch {
        // Non-blocking
      }
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await deleteContactMessage(deleteTarget.id);
      if (selectedId === deleteTarget.id) setSelectedId(null);
      onNotify('success', 'Message deleted', `Removed message from ${deleteTarget.name}`);
      setDeleteTarget(null);
    } catch (err) {
      onNotify('error', 'Delete failed', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#F8FAFC', fontWeight: 700 }}>
          Contact Messages Inbox
        </h2>
        <p style={{ margin: '0.25rem 0 0', color: '#94A3B8', fontSize: '0.88rem' }}>
          Real-time visitor inquiries from your portfolio contact form.
        </p>
      </div>

      {/* Search, Filter & Sort Toolbar */}
      <div
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid rgba(148, 163, 184, 0.14)',
          borderRadius: '14px',
          padding: '1rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '380px' }}>
          <Search
            size={16}
            color="#94A3B8"
            style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, email, or subject..."
            style={{
              width: '100%',
              padding: '0.62rem 0.85rem 0.62rem 2.4rem',
              borderRadius: '9px',
              backgroundColor: '#0F172A',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              color: '#F8FAFC',
              fontSize: '0.86rem',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          {(['all', 'unread', 'read'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setFilter(tab);
                setPage(1);
              }}
              style={{
                padding: '0.5rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                backgroundColor: filter === tab ? '#F97316' : '#0F172A',
                color: filter === tab ? '#FFFFFF' : '#94A3B8',
                fontSize: '0.8rem',
                fontWeight: 600,
                textTransform: 'capitalize',
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          ))}

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            style={{
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              backgroundColor: '#0F172A',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              color: '#F8FAFC',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Inbox Split View */}
      {loading ? (
        <div
          style={{
            height: '280px',
            backgroundColor: '#1E293B',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        />
      ) : filteredMessages.length === 0 ? (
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
          <Inbox size={36} color="#94A3B8" style={{ marginBottom: '0.75rem' }} />
          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#F8FAFC', marginBottom: '0.3rem' }}>
            No messages found
          </div>
          <div style={{ fontSize: '0.86rem' }}>
            {search || filter !== 'all'
              ? 'Try clearing your search query or changing the filter.'
              : 'Visitor submissions from your Contact page will appear here in real time.'}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '1.25rem',
            alignItems: 'start',
          }}
        >
          {/* Message List */}
          <div
            style={{
              backgroundColor: '#1E293B',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              borderRadius: '14px',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {pagedMessages.map((msg) => {
                const active = selectedMessage?.id === msg.id;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => handleSelectMessage(msg)}
                    style={{
                      textAlign: 'left',
                      width: '100%',
                      padding: '1rem 1.15rem',
                      backgroundColor: active ? 'rgba(249, 115, 22, 0.12)' : 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                      borderLeft: active ? '3px solid #F97316' : '3px solid transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.3rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        style={{
                          fontWeight: msg.isRead ? 600 : 700,
                          fontSize: '0.9rem',
                          color: '#F8FAFC',
                        }}
                      >
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: '#F97316',
                            flexShrink: 0,
                          }}
                        />
                      )}
                    </div>
                    <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>{msg.email}</span>
                    <span
                      style={{
                        fontSize: '0.83rem',
                        color: '#CBD5E1',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {msg.subject}
                    </span>
                    <span style={{ fontSize: '0.73rem', color: '#64748B' }}>
                      {formatTimestamp(msg.createdAt)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                style={{
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                  fontSize: '0.8rem',
                  color: '#94A3B8',
                }}
              >
                <span>
                  Page {safePage} of {totalPages}
                </span>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    style={{
                      padding: '0.35rem 0.6rem',
                      borderRadius: '6px',
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: '#F8FAFC',
                      cursor: safePage <= 1 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    style={{
                      padding: '0.35rem 0.6rem',
                      borderRadius: '6px',
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: '#F8FAFC',
                      cursor: safePage >= totalPages ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Detail Pane */}
          {selectedMessage && (
            <div
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(148, 163, 184, 0.14)',
                borderRadius: '14px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.15rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#F8FAFC' }}>
                    {selectedMessage.subject}
                  </h3>
                  <div style={{ marginTop: '0.35rem', fontSize: '0.86rem', color: '#94A3B8' }}>
                    From <strong style={{ color: '#F8FAFC' }}>{selectedMessage.name}</strong> ({selectedMessage.email})
                  </div>
                  <div style={{ marginTop: '0.2rem', fontSize: '0.78rem', color: '#64748B' }}>
                    {formatTimestamp(selectedMessage.createdAt)}
                  </div>
                </div>

                <span
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    backgroundColor: selectedMessage.isRead
                      ? 'rgba(16, 185, 129, 0.15)'
                      : 'rgba(249, 115, 22, 0.16)',
                    color: selectedMessage.isRead ? '#34D399' : '#F97316',
                  }}
                >
                  {selectedMessage.isRead ? 'Read' : 'Unread'}
                </span>
              </div>

              {(selectedMessage.projectType || selectedMessage.budget) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedMessage.projectType && (
                    <span
                      style={{
                        padding: '0.3rem 0.65rem',
                        borderRadius: '8px',
                        backgroundColor: '#0F172A',
                        border: '1px solid rgba(148, 163, 184, 0.18)',
                        fontSize: '0.78rem',
                        color: '#CBD5E1',
                      }}
                    >
                      Type: {selectedMessage.projectType}
                    </span>
                  )}
                  {selectedMessage.budget && (
                    <span
                      style={{
                        padding: '0.3rem 0.65rem',
                        borderRadius: '8px',
                        backgroundColor: '#0F172A',
                        border: '1px solid rgba(148, 163, 184, 0.18)',
                        fontSize: '0.78rem',
                        color: '#CBD5E1',
                      }}
                    >
                      Budget: {selectedMessage.budget}
                    </span>
                  )}
                </div>
              )}

              <div
                style={{
                  backgroundColor: '#0F172A',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  borderRadius: '12px',
                  padding: '1.15rem',
                  color: '#E2E8F0',
                  fontSize: '0.93rem',
                  lineHeight: 1.65,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {selectedMessage.message}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <a
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject}`)}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.6rem 1rem',
                    borderRadius: '9px',
                    backgroundColor: '#F97316',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                  }}
                >
                  <Reply size={15} />
                  <span>Reply via Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleToggleRead(selectedMessage, !selectedMessage.isRead)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.6rem 1rem',
                    borderRadius: '9px',
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    color: '#F8FAFC',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {selectedMessage.isRead ? <Mail size={15} /> : <MailOpen size={15} />}
                  <span>{selectedMessage.isRead ? 'Mark Unread' : 'Mark Read'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(selectedMessage)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.6rem 1rem',
                    borderRadius: '9px',
                    backgroundColor: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#FCA5A5',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={15} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message?"
        description={`Are you sure you want to permanently delete the message from ${deleteTarget?.name ?? 'this sender'}?`}
        confirmLabel="Delete Message"
        loading={busy}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
