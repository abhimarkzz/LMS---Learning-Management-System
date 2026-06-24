import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    // In a real app, send to error tracking service (Sentry, etc.)
    console.error('[ErrorBoundary caught]:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          reset: this.handleReset,
        });
      }
      return (
        <DefaultFallback
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          onReset={this.handleReset}
          compact={this.props.compact}
        />
      );
    }
    return this.props.children;
  }
}

function DefaultFallback({ error, errorInfo, onReset, compact }) {
  if (compact) {
    return (
      <div
        style={{
          background: 'rgba(244,63,94,0.08)',
          border: '1px solid rgba(244,63,94,0.25)',
          borderRadius: '10px',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '1.2rem' }}>⚠️</span>
        <div style={{ flex: 1 }}>
          <p style={{ color: '#f43f5e', fontWeight: 500, fontSize: '0.875rem', margin: 0 }}>
            Something went wrong in this section.
          </p>
        </div>
        <button className="btn btn-sm btn-secondary" onClick={onReset}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          maxWidth: 480,
          width: '100%',
          background: 'var(--bg-card)',
          border: '1px solid rgba(244,63,94,0.25)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            background: 'rgba(244,63,94,0.1)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            fontSize: '1.8rem',
          }}
        >
          🚫
        </div>
        <h2 style={{ marginBottom: 8, color: 'var(--text-primary)' }}>Something went wrong</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
          An unexpected error occurred. The error has been logged. Try resetting this section or
          refreshing the page.
        </p>
        {process.env.NODE_ENV === 'development' && error && (
          <details
            style={{
              textAlign: 'left',
              background: 'var(--bg-deep)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              marginBottom: 24,
            }}
          >
            <summary
              style={{
                color: 'var(--accent-rose)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              Error details (dev only)
            </summary>
            <pre
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                marginTop: 8,
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {error.toString()}
              {errorInfo?.componentStack}
            </pre>
          </details>
        )}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={onReset}>
            Reset section
          </button>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;
