import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message?: string;
}

export const AdminToastContainer: React.FC<{
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '1.25rem',
        right: '1.25rem',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        maxWidth: '380px',
        width: 'calc(100vw - 2.5rem)',
      }}
    >
      {toasts.map((toast) => {
        const accent =
          toast.type === 'success' ? '#10B981' : toast.type === 'error' ? '#EF4444' : '#F97316';
        const Icon =
          toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertTriangle : Info;

        return (
          <div
            key={toast.id}
            style={{
              backgroundColor: '#1E293B',
              border: `1px solid ${accent}55`,
              borderLeft: `4px solid ${accent}`,
              borderRadius: '12px',
              padding: '0.9rem 1rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
              color: '#F8FAFC',
            }}
          >
            <Icon size={18} color={accent} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', lineHeight: 1.3 }}>{toast.title}</div>
              {toast.message && (
                <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '0.2rem', lineHeight: 1.4 }}>
                  {toast.message}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const ConfirmDialog: React.FC<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        backgroundColor: 'rgba(2, 6, 23, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          borderRadius: '16px',
          maxWidth: '420px',
          width: '100%',
          padding: '1.5rem',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: danger ? 'rgba(239, 68, 68, 0.14)' : 'rgba(249, 115, 22, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: danger ? '#EF4444' : '#F97316',
            }}
          >
            <AlertTriangle size={20} />
          </div>
          <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#F8FAFC', fontWeight: 700 }}>{title}</h3>
        </div>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: '1.5rem' }}>
          {description}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '8px',
              backgroundColor: '#0F172A',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#F8FAFC',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            style={{
              padding: '0.6rem 1.15rem',
              borderRadius: '8px',
              backgroundColor: danger ? '#EF4444' : '#F97316',
              border: 'none',
              color: '#FFFFFF',
              cursor: loading ? 'wait' : 'pointer',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
