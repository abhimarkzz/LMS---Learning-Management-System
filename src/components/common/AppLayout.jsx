import { useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Avatar } from '../common/UI';

const STUDENT_NAV = [
  {
    section: 'LEARN',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: '⊞' },
      { path: '/courses', label: 'Courses', icon: '📚' },
      { path: '/my-courses', label: 'My Learning', icon: '🎓' },
      { path: '/quizzes', label: 'Quizzes', icon: '📝' },
    ],
  },
  {
    section: 'GROWTH',
    items: [
      { path: '/progress', label: 'Progress', icon: '📈' },
      { path: '/certificates', label: 'Certificates', icon: '🏆' },
      { path: '/leaderboard', label: 'Leaderboard', icon: '🥇' },
    ],
  },
  {
    section: 'ACCOUNT',
    items: [
      { path: '/profile', label: 'Profile', icon: '👤' },
      { path: '/settings', label: 'Settings', icon: '⚙' },
    ],
  },
];

const ADMIN_NAV = [
  {
    section: 'MANAGEMENT',
    items: [
      { path: '/admin', label: 'Dashboard', icon: '⊞' },
      { path: '/admin/courses', label: 'Courses', icon: '📚' },
      { path: '/admin/students', label: 'Students', icon: '👥' },
      { path: '/admin/quizzes', label: 'Quizzes', icon: '📝' },
    ],
  },
  {
    section: 'ANALYTICS',
    items: [
      { path: '/admin/analytics', label: 'Analytics', icon: '📊' },
      { path: '/admin/reports', label: 'Reports', icon: '📄' },
    ],
  },
  { section: 'SYSTEM', items: [{ path: '/admin/settings', label: 'Settings', icon: '⚙' }] },
];

// ── PRESENTER: Sidebar
function Sidebar({ navGroups, currentPath, onNavigate, user, onLogout, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'var(--grad-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            🧠
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--text-primary)',
              }}
            >
              LearnAI
            </div>
            <div
              style={{
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {user?.role === 'admin' ? 'Admin Panel' : 'Learning Platform'}
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navGroups.map((group) => (
          <div key={group.section}>
            <div className="nav-section-label">{group.section}</div>
            {group.items.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path !== '/dashboard' &&
                  item.path !== '/admin' &&
                  currentPath.startsWith(item.path));
              return (
                <div
                  key={item.path}
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => onNavigate(item.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onNavigate(item.path);
                  }}
                >
                  <span style={{ fontSize: '1rem', width: 20, textAlign: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div style={{ padding: '16px 16px', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Avatar initials={user?.avatar} color={user?.avatarColor} size={34} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user?.name}
            </div>
            <div
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user?.email}
            </div>
          </div>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={onLogout}
          style={{ width: '100%', justifyContent: 'center', color: 'var(--accent-rose)' }}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}

// ── PRESENTER: Topbar
function Topbar({ title, user, onMenuToggle, onNavigate }) {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          className="btn-icon btn btn-ghost"
          onClick={onMenuToggle}
          style={{ display: 'none' }}
          aria-label="Toggle menu"
          id="menu-toggle"
        >
          ☰
        </button>
        <div>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>{title}</h3>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {user?.role === 'student' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 12px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
            }}
          >
            <span>⚡</span>
            <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>
              {user.xp?.toLocaleString()}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>XP</span>
          </div>
        )}
        {user?.role === 'student' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 12px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
            }}
          >
            <span>🔥</span>
            <span style={{ color: 'var(--accent-rose)', fontWeight: 600 }}>{user.streak}</span>
            <span style={{ color: 'var(--text-muted)' }}>streak</span>
          </div>
        )}
        <button
          onClick={() => onNavigate(user?.role === 'admin' ? '/admin' : '/profile')}
          style={{ background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <Avatar initials={user?.avatar} color={user?.avatarColor} size={36} />
        </button>
      </div>
    </header>
  );
}

// ── CONTAINER: AppLayout
function AppLayout({ children, title = 'LearnAI' }) {
  const { user, isAdmin, logout } = useAuth();
  const { sidebarOpen, toggleSidebar } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const overlayRef = useRef(null);

  const navGroups = isAdmin ? ADMIN_NAV : STUDENT_NAV;

  // Close sidebar on route change (mobile)
  useEffect(() => {
    if (sidebarOpen) toggleSidebar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Derive page title from path
  const pageTitle = (() => {
    const path = location.pathname;
    const allItems = navGroups.flatMap((g) => g.items);
    const match = allItems.find(
      (i) => i.path === path || (path.startsWith(i.path) && i.path.length > 1),
    );
    return match ? match.label : title;
  })();

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          ref={overlayRef}
          onClick={toggleSidebar}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5,9,20,0.7)',
            zIndex: 99,
            display: 'none',
          }}
        />
      )}

      <Sidebar
        navGroups={navGroups}
        currentPath={location.pathname}
        onNavigate={(path) => navigate(path)}
        user={user}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
      />

      <div className="main-content">
        <Topbar
          title={pageTitle}
          user={user}
          onMenuToggle={toggleSidebar}
          onNavigate={(path) => navigate(path)}
        />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}

export default AppLayout;
