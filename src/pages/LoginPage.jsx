import  { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Spinner } from '../components/common/UI';

// ── PRESENTER (Dumb) component — purely visual, zero business logic
function LoginFormView({
  formData,
  errors,
  loading,
  showPassword,
  emailRef,
  passwordRef,
  onFieldChange,
  onBlur,
  onSubmit,
  onTogglePassword,
  demoCredentials,
  onFillDemo,
}) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        background: 'var(--bg-void)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: 320,
          height: 320,
          background: 'radial-gradient(circle, rgba(79,142,247,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '8%',
          width: 280,
          height: 280,
          background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Left brand panel */}
      <div
        style={{
          width: '45%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px',
          borderRight: '1px solid var(--border-subtle)',
        }}
        className="login-brand"
      >
        <div style={{ marginBottom: 48 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: 'var(--grad-primary)',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem',
              marginBottom: 24,
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            🧠
          </div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: 12, lineHeight: 1.1 }}>
            The future of
            <br />
            <span
              style={{
                background: 'var(--grad-primary)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              intelligent learning
            </span>
          </h1>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.95rem',
              maxWidth: 340,
              lineHeight: 1.7,
            }}
          >
            AI-powered courses, adaptive quizzes, and real-time progress tracking — built for the
            modern learner.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { icon: '🎯', text: 'Adaptive learning paths tailored to you' },
            { icon: '📊', text: 'Real-time progress analytics & insights' },
            { icon: '🏆', text: 'Earn verifiable certificates on completion' },
            { icon: '🤖', text: 'AI tutor available 24/7 for every course' },
          ].map((f, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                color: 'var(--text-secondary)',
                fontSize: '0.875rem',
              }}
            >
              <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{f.icon}</span>
              {f.text}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 48,
            padding: '16px 20px',
            background: 'var(--bg-elevated)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              marginBottom: 10,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontWeight: 600,
            }}
          >
            Quick demo access
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {demoCredentials.map((d) => (
              <button
                key={d.role}
                className="btn btn-secondary btn-sm"
                onClick={() => onFillDemo(d)}
              >
                {d.role === 'student' ? '🎓' : '⚙️'} {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ marginBottom: 36 }}>
            <h2 style={{ marginBottom: 6 }}>Sign in to LearnAI</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Access your courses, quizzes, and certificates.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Email field */}
              <div className="form-group">
                <label className="form-label">Email address</label>
                <input
                  ref={emailRef}
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => onFieldChange('email', e.target.value)}
                  onBlur={() => onBlur('email')}
                  autoComplete="email"
                  disabled={loading}
                />
                {errors.email && <span className="form-error">⚠ {errors.email}</span>}
              </div>

              {/* Password field */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    ref={passwordRef}
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => onFieldChange('password', e.target.value)}
                    onBlur={() => onBlur('password')}
                    autoComplete="current-password"
                    disabled={loading}
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={onTogglePassword}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      color: 'var(--text-muted)',
                      fontSize: '1rem',
                      cursor: 'pointer',
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.password && <span className="form-error">⚠ {errors.password}</span>}
              </div>

              {/* API error */}
              {errors.api && (
                <div
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(244,63,94,0.08)',
                    border: '1px solid rgba(244,63,94,0.25)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p style={{ color: 'var(--accent-rose)', fontSize: '0.875rem', margin: 0 }}>
                    ⚠ {errors.api}
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
                style={{ justifyContent: 'center', marginTop: 4 }}
              >
                {loading ? (
                  <>
                    <Spinner size={16} color="#fff" /> Signing in…
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </div>
          </form>

          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              LearnAI LMS — Powered by Anthropic Claude
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── CONTAINER (Smart) component — owns logic, state, side-effects
function LoginPage() {
  const { login, isAuthenticated, isAdmin, clearError } = useAuth();
  const { addToast } = useApp();
  const navigate = useNavigate();

  // Controlled form state
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // useRef for DOM focus management
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(isAdmin ? '/admin' : '/dashboard', { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate]);

  useEffect(() => {
    emailRef.current?.focus();
    return () => clearError();
  }, [clearError]);

  const DEMO_CREDENTIALS = [
    { role: 'student', label: 'Student Demo', email: 'alex@lms.dev', password: 'Student@123' },
    { role: 'admin', label: 'Admin Demo', email: 'admin@lms.dev', password: 'Admin@123' },
  ];

  // Validation logic
  const validate = useCallback((fields) => {
    const errs = {};
    if (!fields.email?.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      errs.email = 'Enter a valid email address.';
    }
    if (!fields.password) {
      errs.password = 'Password is required.';
    } else if (fields.password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    return errs;
  }, []);

  const handleFieldChange = useCallback(
    (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (touched[field]) {
        const errs = validate({ ...formData, [field]: value });
        setErrors((prev) => ({ ...prev, [field]: errs[field], api: undefined }));
      }
    },
    [formData, touched, validate],
  );

  const handleBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const errs = validate(formData);
      setErrors((prev) => ({ ...prev, [field]: errs[field] }));
      if (errs[field] && field === 'email') passwordRef.current?.blur();
    },
    [formData, validate],
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const allTouched = { email: true, password: true };
      setTouched(allTouched);
      const errs = validate(formData);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        // Focus first errored field (useRef usage)
        if (errs.email) emailRef.current?.focus();
        else if (errs.password) passwordRef.current?.focus();
        return;
      }
      setLoading(true);
      // Simulate async auth (real app would call API)
      await new Promise((r) => setTimeout(r, 700));
      const result = login(formData.email, formData.password);
      setLoading(false);
      if (!result.success) {
        setErrors({ api: result.error });
        emailRef.current?.focus();
      } else {
        addToast(`Welcome back, ${result.user.name}! 👋`, 'success');
      }
    },
    [formData, validate, login, addToast],
  );

  const handleFillDemo = useCallback((cred) => {
    setFormData({ email: cred.email, password: cred.password });
    setErrors({});
    setTouched({});
  }, []);

  return (
    <LoginFormView
      formData={formData}
      errors={errors}
      loading={loading}
      showPassword={showPassword}
      emailRef={emailRef}
      passwordRef={passwordRef}
      onFieldChange={handleFieldChange}
      onBlur={handleBlur}
      onSubmit={handleSubmit}
      onTogglePassword={() => setShowPassword((p) => !p)}
      demoCredentials={DEMO_CREDENTIALS}
      onFillDemo={handleFillDemo}
    />
  );
}

export default LoginPage;
