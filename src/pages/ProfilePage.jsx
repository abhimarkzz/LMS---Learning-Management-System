import { useState, useRef, useCallback, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { SectionHeader, Avatar, Badge, Spinner } from '../components/common/UI';

// ── Presenter: Profile Form View (Dumb)
function ProfileFormView({
  formData,
  errors,
  loading,
  avatarRef,
  nameRef,
  onFieldChange,
  onBlur,
  onSubmit,
  user,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Avatar section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '16px',
            background: 'var(--bg-deep)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Avatar initials={user.avatar} color={user.avatarColor} size={56} />
          <div>
            <p
              style={{
                margin: '0 0 4px',
                fontWeight: 600,
                fontSize: '0.875rem',
                color: 'var(--text-primary)',
              }}
            >
              {user.name}
            </p>
            <p style={{ margin: '0 0 8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Member since {user.joinDate}
            </p>
            <Badge variant={user.role === 'admin' ? 'violet' : 'blue'}>{user.role}</Badge>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 14 }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              ref={nameRef}
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={formData.name}
              onChange={(e) => onFieldChange('name', e.target.value)}
              onBlur={() => onBlur('name')}
              placeholder="Your full name"
            />
            {errors.name && <span className="form-error">⚠ {errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              value={formData.email}
              onChange={(e) => onFieldChange('email', e.target.value)}
              onBlur={() => onBlur('email')}
              placeholder="your@email.com"
            />
            {errors.email && <span className="form-error">⚠ {errors.email}</span>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea
            className="form-input"
            value={formData.bio}
            onChange={(e) => onFieldChange('bio', e.target.value)}
            placeholder="A short bio about yourself..."
            rows={3}
            style={{ resize: 'vertical' }}
          />
        </div>

        <div className="grid-2" style={{ gap: 14 }}>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-input"
              value={formData.location}
              onChange={(e) => onFieldChange('location', e.target.value)}
              placeholder="City, Country"
            />
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input
              type="url"
              className="form-input"
              value={formData.linkedin}
              onChange={(e) => onFieldChange('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        </div>

        <div className="divider" />

        <h4 style={{ margin: 0 }}>Change Password</h4>

        <div className="form-group">
          <label className="form-label">Current Password</label>
          <input
            type="password"
            className={`form-input ${errors.currentPassword ? 'error' : ''}`}
            value={formData.currentPassword}
            onChange={(e) => onFieldChange('currentPassword', e.target.value)}
            placeholder="Enter current password"
          />
          {errors.currentPassword && <span className="form-error">⚠ {errors.currentPassword}</span>}
        </div>

        <div className="grid-2" style={{ gap: 14 }}>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className={`form-input ${errors.newPassword ? 'error' : ''}`}
              value={formData.newPassword}
              onChange={(e) => onFieldChange('newPassword', e.target.value)}
              placeholder="Min 8 characters"
            />
            {errors.newPassword && <span className="form-error">⚠ {errors.newPassword}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              value={formData.confirmPassword}
              onChange={(e) => onFieldChange('confirmPassword', e.target.value)}
              placeholder="Repeat new password"
            />
            {errors.confirmPassword && (
              <span className="form-error">⚠ {errors.confirmPassword}</span>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ alignSelf: 'flex-start', minWidth: 160 }}
        >
          {loading ? (
            <>
              <Spinner size={16} color="#fff" /> Saving…
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </div>
    </form>
  );
}

// ── Container: Profile Page (Smart)
function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { addToast } = useApp();
  const nameRef = useRef(null);
  const avatarRef = useRef(null);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    location: user?.location || '',
    linkedin: user?.linkedin || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);

  // Sync if user changes (e.g., after update)
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: user?.name || '',
      email: user?.email || '',
      bio: user?.bio || '',
      location: user?.location || '',
      linkedin: user?.linkedin || '',
    }));
  }, [user]);

  // Focus name on mount (useRef)
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const validate = useCallback(
    (fields) => {
      const errs = {};
      if (!fields.name?.trim()) errs.name = 'Name is required.';
      else if (fields.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';

      if (!fields.email?.trim()) errs.email = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
        errs.email = 'Enter a valid email.';

      if (fields.newPassword) {
        if (!fields.currentPassword)
          errs.currentPassword = 'Enter your current password to change it.';
        else if (fields.currentPassword !== user?.password)
          errs.currentPassword = 'Current password is incorrect.';
        if (fields.newPassword.length < 8)
          errs.newPassword = 'New password must be at least 8 characters.';
        if (fields.newPassword !== fields.confirmPassword)
          errs.confirmPassword = 'Passwords do not match.';
      }
      return errs;
    },
    [user?.password],
  );

  const handleFieldChange = useCallback(
    (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (touched[field]) {
        const errs = validate({ ...formData, [field]: value });
        setErrors((prev) => ({ ...prev, [field]: errs[field] }));
      }
    },
    [formData, touched, validate],
  );

  const handleBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const errs = validate(formData);
      setErrors((prev) => ({ ...prev, [field]: errs[field] }));
    },
    [formData, validate],
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const allTouched = Object.fromEntries(Object.keys(formData).map((k) => [k, true]));
      setTouched(allTouched);
      const errs = validate(formData);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        if (errs.name) nameRef.current?.focus();
        return;
      }
      setLoading(true);
      await new Promise((r) => setTimeout(r, 600));
      const updates = {
        ...user,
        name: formData.name.trim(),
        email: formData.email.trim(),
        bio: formData.bio,
        location: formData.location,
        linkedin: formData.linkedin,
      };
      if (formData.newPassword) {
        updates.password = formData.newPassword;
      }
      updateUser(updates);
      setFormData((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      }));
      setErrors({});
      setTouched({});
      setLoading(false);
      addToast('Profile updated successfully! ✅', 'success');
    },
    [formData, validate, user, updateUser, addToast],
  );

  return (
    <div>
      <SectionHeader title="Profile & Settings" subtitle="Manage your account and preferences" />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Profile form */}
        <div className="card">
          <h4 style={{ margin: '0 0 20px' }}>Account Details</h4>
          <ProfileFormView
            formData={formData}
            errors={errors}
            loading={loading}
            avatarRef={avatarRef}
            nameRef={nameRef}
            onFieldChange={handleFieldChange}
            onBlur={handleBlur}
            onSubmit={handleSubmit}
            user={user}
          />
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Stats summary */}
          <div className="card">
            <h4 style={{ margin: '0 0 16px' }}>Learning Stats</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                {
                  label: 'XP Earned',
                  value: `⚡ ${user?.xp?.toLocaleString()}`,
                  color: 'var(--accent-amber)',
                },
                {
                  label: 'Day Streak',
                  value: `🔥 ${user?.streak} days`,
                  color: 'var(--accent-rose)',
                },
                {
                  label: 'Study Hours',
                  value: `⏱ ${user?.totalHours}h total`,
                  color: 'var(--accent-primary)',
                },
                {
                  label: 'Certificates',
                  value: `🏆 ${user?.certificates?.length || 0} earned`,
                  color: 'var(--accent-emerald)',
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    background: 'var(--bg-deep)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {stat.label}
                  </span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: stat.color }}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notification settings */}
          <div className="card">
            <h4 style={{ margin: '0 0 16px' }}>Notifications</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'New course alerts', enabled: true },
                { label: 'Quiz reminders', enabled: true },
                { label: 'Streak warnings', enabled: true },
                { label: 'Certificate issued', enabled: true },
                { label: 'Weekly digest', enabled: false },
              ].map((n, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {n.label}
                  </span>
                  <div
                    style={{
                      width: 40,
                      height: 22,
                      borderRadius: 11,
                      background: n.enabled ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'background 0.2s',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 2,
                        left: n.enabled ? 20 : 2,
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: '#fff',
                        transition: 'left 0.2s',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Danger zone */}
          <div className="card" style={{ borderColor: 'rgba(244,63,94,0.2)' }}>
            <h4 style={{ margin: '0 0 8px', color: 'var(--accent-rose)' }}>Danger Zone</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 14 }}>
              These actions are permanent and cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => addToast('Data export initiated.', 'info')}
              >
                Export Data
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => addToast('Account deletion requires email confirmation.', 'warning')}
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
