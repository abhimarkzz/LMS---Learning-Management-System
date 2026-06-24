import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';

// ─── Toast System ─────────────────────────────────────────────
export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  const typeConfig = {
    success: {
      icon: '✓',
      color: 'var(--accent-emerald)',
      bg: 'rgba(16,185,129,0.1)',
      border: 'rgba(16,185,129,0.25)',
    },
    error: {
      icon: '✕',
      color: 'var(--accent-rose)',
      bg: 'rgba(244,63,94,0.1)',
      border: 'rgba(244,63,94,0.25)',
    },
    info: {
      icon: 'ℹ',
      color: 'var(--accent-primary)',
      bg: 'rgba(79,142,247,0.1)',
      border: 'rgba(79,142,247,0.25)',
    },
    warning: {
      icon: '⚠',
      color: 'var(--accent-amber)',
      bg: 'rgba(245,158,11,0.1)',
      border: 'rgba(245,158,11,0.25)',
    },
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {toasts.map((toast) => {
        const cfg = typeConfig[toast.type] || typeConfig.info;
        return (
          <div
            key={toast.id}
            className="toast"
            style={{ background: cfg.bg, borderColor: cfg.border }}
          >
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: cfg.color,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {cfg.icon}
            </span>
            <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
              {toast.message}
            </span>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'none',
                color: 'var(--text-muted)',
                fontSize: '1.1rem',
                lineHeight: 1,
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ─── Modal Wrapper ────────────────────────────────────────────
export function Modal({ children, onClose, title, maxWidth = 520 }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" style={{ maxWidth }}>
        {title && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <h3 style={{ margin: 0 }}>{title}</h3>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                color: 'var(--text-muted)',
                fontSize: '1.4rem',
                cursor: 'pointer',
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

// ─── Loading Spinner ──────────────────────────────────────────
export function Spinner({ size = 24, color }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: `2px solid var(--border-subtle)`,
        borderTopColor: color || 'var(--accent-primary)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        flexShrink: 0,
      }}
    />
  );
}

export function LoadingScreen({ message = 'Loading...' }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'var(--grad-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'float 2s ease-in-out infinite',
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>🧠</span>
        </div>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{message}</p>
    </div>
  );
}

// ─── Avatar ───────────────────────────────────────────────────
export function Avatar({ initials, color, size = 36, className }) {
  return (
    <div
      className={`avatar ${className || ''}`}
      style={{
        width: size,
        height: size,
        background: `${color}22`,
        color: color || 'var(--accent-primary)',
        border: `1.5px solid ${color || 'var(--accent-primary)'}44`,
        fontSize: size * 0.35,
      }}
    >
      {initials}
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────
export function ProgressBar({ value, max = 100, height = 6, showLabel, color }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div className="progress-bar-wrap" style={{ flex: 1, height }}>
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%`, background: color || 'var(--grad-primary)' }}
        />
      </div>
      {showLabel && (
        <span
          style={{ fontSize: '0.78rem', color: 'var(--text-muted)', width: 32, textAlign: 'right' }}
        >
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────
export function Badge({ children, variant = 'blue' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

// ─── Empty State ──────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      {title && <h4 style={{ color: 'var(--text-primary)' }}>{title}</h4>}
      {message && (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: 320 }}>{message}</p>
      )}
      {action}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────
export function StatCard({ label, value, icon, trend, trendLabel, color }) {
  const isPositive = trend >= 0;
  return (
    <div
      className="stat-card"
      style={{ borderTop: `2px solid ${color || 'var(--accent-primary)'}` }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {label}
        </span>
        {icon && <span style={{ fontSize: '1.2rem', opacity: 0.7 }}>{icon}</span>}
      </div>
      <div
        style={{
          fontSize: '1.9rem',
          fontWeight: 700,
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
          lineHeight: 1.1,
          marginBottom: 8,
        }}
      >
        {value}
      </div>
      {trend !== undefined && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}>
          <span
            style={{
              color: isPositive ? 'var(--accent-emerald)' : 'var(--accent-rose)',
              fontWeight: 600,
            }}
          >
            {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{trendLabel || 'vs last month'}</span>
        </div>
      )}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────
export function SectionHeader({ title, subtitle, action, badge }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 24,
        flexWrap: 'wrap',
        gap: 12,
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          {badge && <Badge variant="blue">{badge}</Badge>}
        </div>
        {subtitle && (
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

// ─── AI Badge ─────────────────────────────────────────────────
export function AIBadge() {
  return (
    <span className="ai-badge">
      <span className="ai-dot" />
      AI Powered
    </span>
  );
}

// ─── Tab List ─────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tab-list">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={`tab-btn ${active === tab.value ? 'active' : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ─── Skeleton Loader ──────────────────────────────────────────
export function SkeletonCard() {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="skeleton" style={{ height: 20, width: '60%' }} />
      <div className="skeleton" style={{ height: 14, width: '90%' }} />
      <div className="skeleton" style={{ height: 14, width: '75%' }} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <div className="skeleton" style={{ height: 32, width: 80, borderRadius: 20 }} />
        <div className="skeleton" style={{ height: 32, width: 80, borderRadius: 20 }} />
      </div>
    </div>
  );
}
