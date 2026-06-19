import React from 'react';

// Fallback UI component (presenter/dumb component)
function ErrorFallback({ error, onReset }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 24px', textAlign: 'center',
      minHeight: '400px'
    }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>⚠️</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: '#1A1B2E' }}>
        Something went wrong
      </h2>
      <p style={{ color: '#6B7280', marginBottom: 8, maxWidth: 400 }}>
        An unexpected error occurred in this section. We've logged the issue.
      </p>
      {error && (
        <code style={{
          display: 'block', background: '#FEF2F2', border: '1px solid #FCA5A5',
          borderRadius: 8, padding: '8px 16px', fontSize: 12, color: '#DC2626',
          marginBottom: 24, maxWidth: 480, wordBreak: 'break-all'
        }}>
          {error.message}
        </code>
      )}
      <button
        onClick={onReset}
        style={{
          background: '#6C63FF', color: '#fff', border: 'none',
          borderRadius: 8, padding: '10px 24px', fontSize: 14,
          fontWeight: 600, cursor: 'pointer'
        }}
      >
        Try again
      </button>
    </div>
  );
}

// Container: Error Boundary class component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
    this.reset = this.reset.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  reset() {
    this.setState({ hasError: false, error: null });
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          error={this.state.error}
          onReset={this.reset}
        />
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;