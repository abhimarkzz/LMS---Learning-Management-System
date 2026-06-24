import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { COURSES_DATA, ADMIN_STATS, LEADERBOARD } from '../data/seed';
import { StatCard, SectionHeader, Badge, Avatar, Tabs, AIBadge } from '../components/common/UI';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';

const ChartTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 8,
          padding: '8px 14px',
        }}
      >
        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</p>
        {payload.map((p, i) => (
          <p
            key={i}
            style={{
              margin: '2px 0 0',
              fontSize: '0.875rem',
              color: p.color || 'var(--accent-primary)',
              fontWeight: 600,
            }}
          >
            {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ── Presenter: Students Table
function StudentsTable({ users, onViewStudent }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h4 style={{ margin: 0 }}>All Students</h4>
        <Badge variant="blue">{users.filter((u) => u.role === 'student').length} total</Badge>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Enrolled</th>
            <th>XP</th>
            <th>Streak</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((u) => u.role === 'student')
            .map((u) => (
              <tr key={u.id} style={{ cursor: 'pointer' }} onClick={() => onViewStudent(u)}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar initials={u.avatar} color={u.avatarColor} size={30} />
                    <div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {u.name}
                      </p>
                      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {u.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td>{u.enrolledCourses?.length || 0} courses</td>
                <td>
                  <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>
                    ⚡ {u.xp?.toLocaleString()}
                  </span>
                </td>
                <td>
                  <span style={{ color: 'var(--accent-rose)' }}>🔥 {u.streak}d</span>
                </td>
                <td>
                  <Badge variant="green">Active</Badge>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Presenter: Courses Management Table
function CoursesTable({ courses, onToggleCourse }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h4 style={{ margin: 0 }}>All Courses</h4>
        <Badge variant="blue">{courses.length} total</Badge>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Course</th>
            <th>Level</th>
            <th>Enrolled</th>
            <th>Rating</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: c.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                      flexShrink: 0,
                    }}
                  >
                    {c.emoji}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {c.title}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {c.instructor}
                    </p>
                  </div>
                </div>
              </td>
              <td>
                <Badge
                  variant={
                    c.level === 'Beginner' ? 'green' : c.level === 'Intermediate' ? 'amber' : 'rose'
                  }
                >
                  {c.level}
                </Badge>
              </td>
              <td>{c.enrolled.toLocaleString()}</td>
              <td>⭐ {c.rating}</td>
              <td>
                <Badge variant="green">Published</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Container: Admin Dashboard
function AdminDashboard() {
  const { users } = useAuth();
  const { addToast } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const adminStats = [
    {
      label: 'Total Students',
      value: ADMIN_STATS.totalStudents.toLocaleString(),
      icon: '👥',
      trend: 18,
      color: 'var(--accent-primary)',
    },
    {
      label: 'Active Courses',
      value: ADMIN_STATS.totalCourses,
      icon: '📚',
      trend: 2,
      color: 'var(--accent-emerald)',
    },
    {
      label: 'Total Revenue',
      value: `$${(ADMIN_STATS.totalRevenue / 1000).toFixed(0)}K`,
      icon: '💰',
      trend: 24,
      color: 'var(--accent-amber)',
    },
    {
      label: 'Completion Rate',
      value: `${ADMIN_STATS.completionRate}%`,
      icon: '🎯',
      trend: 5,
      color: 'var(--accent-violet)',
    },
  ];

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'students', label: 'Students' },
    { value: 'courses', label: 'Courses' },
    { value: 'analytics', label: 'Analytics' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
        <AIBadge />
      </div>

      <div style={{ marginBottom: 24 }}>
        <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === 'overview' && (
        <div>
          <div className="grid-4" style={{ marginBottom: 28 }}>
            {adminStats.map((s, i) => (
              <StatCard key={i} {...s} />
            ))}
          </div>

          <div className="grid-2" style={{ marginBottom: 28 }}>
            {/* Enrollment trend */}
            <div className="card chart-wrap">
              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Monthly Enrollments
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={ADMIN_STATS.monthlyEnrollments}>
                  <defs>
                    <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4f8ef7" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#4f8ef7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    name="Enrollments"
                    stroke="#4f8ef7"
                    strokeWidth={2}
                    fill="url(#enrollGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Category breakdown */}
            <div className="card chart-wrap">
              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Enrollment by Category
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={ADMIN_STATS.categoryBreakdown}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {ADMIN_STATS.categoryBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => `${val}%`}
                    contentStyle={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 8,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top courses */}
          <SectionHeader title="Top Performing Courses" />
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Category</th>
                  <th>Students</th>
                  <th>Rating</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {COURSES_DATA.sort((a, b) => b.enrolled - a.enrolled)
                  .slice(0, 4)
                  .map((c) => (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 6,
                              background: c.color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.8rem',
                            }}
                          >
                            {c.emoji}
                          </div>
                          <span
                            style={{
                              fontWeight: 500,
                              color: 'var(--text-primary)',
                              fontSize: '0.875rem',
                            }}
                          >
                            {c.title}
                          </span>
                        </div>
                      </td>
                      <td>
                        <Badge variant="blue">{c.category}</Badge>
                      </td>
                      <td>{c.enrolled.toLocaleString()}</td>
                      <td>⭐ {c.rating}</td>
                      <td style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                        $
                        {(c.enrolled * 29.99).toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── STUDENTS TAB ── */}
      {activeTab === 'students' && (
        <div>
          {selectedStudent ? (
            <div>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedStudent(null)}
                style={{ marginBottom: 20 }}
              >
                ← All Students
              </button>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                  <Avatar
                    initials={selectedStudent.avatar}
                    color={selectedStudent.avatarColor}
                    size={56}
                  />
                  <div>
                    <h3 style={{ margin: '0 0 4px' }}>{selectedStudent.name}</h3>
                    <p
                      style={{
                        margin: '0 0 8px',
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem',
                      }}
                    >
                      {selectedStudent.email}
                    </p>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Badge variant="green">Active</Badge>
                      <Badge variant="blue">Student</Badge>
                    </div>
                  </div>
                </div>
                <div className="grid-4" style={{ marginBottom: 20 }}>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 16,
                      background: 'var(--bg-deep)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {selectedStudent.enrolledCourses?.length}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Courses</div>
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 16,
                      background: 'var(--bg-deep)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div
                      style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-amber)' }}
                    >
                      ⚡{selectedStudent.xp?.toLocaleString()}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>XP Earned</div>
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 16,
                      background: 'var(--bg-deep)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div
                      style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-rose)' }}
                    >
                      🔥{selectedStudent.streak}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Day Streak
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 16,
                      background: 'var(--bg-deep)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--accent-emerald)',
                      }}
                    >
                      {selectedStudent.totalHours}h
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Study Time
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      addToast('Email sent to student!', 'success');
                    }}
                  >
                    📧 Send Message
                  </button>
                  <button className="btn btn-danger btn-sm">⚠ Suspend</button>
                </div>
              </div>
            </div>
          ) : (
            <StudentsTable users={users} onViewStudent={setSelectedStudent} />
          )}
        </div>
      )}

      {/* ── COURSES TAB ── */}
      {activeTab === 'courses' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button
              className="btn btn-primary"
              onClick={() => addToast('Course creation coming soon!', 'info')}
            >
              + Add Course
            </button>
          </div>
          <CoursesTable courses={COURSES_DATA} />
        </div>
      )}

      {/* ── ANALYTICS TAB ── */}
      {activeTab === 'analytics' && (
        <div>
          <SectionHeader title="Platform Analytics" subtitle="Deep-dive performance metrics" />
          <div className="grid-2" style={{ marginBottom: 24 }}>
            <div className="card chart-wrap">
              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Enrollments by Category
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={ADMIN_STATS.categoryBreakdown} layout="vertical">
                  <XAxis
                    type="number"
                    tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Share %" radius={[0, 4, 4, 0]}>
                    {ADMIN_STATS.categoryBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Top Learners
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {LEADERBOARD.map((l) => (
                  <div key={l.rank} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 20, textAlign: 'center', fontSize: '0.85rem' }}>
                      {l.rank === 1
                        ? '🥇'
                        : l.rank === 2
                          ? '🥈'
                          : l.rank === 3
                            ? '🥉'
                            : `#${l.rank}`}
                    </span>
                    <Avatar initials={l.avatar} color={l.color} size={30} />
                    <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                      {l.name}
                    </span>
                    <span
                      style={{ color: 'var(--accent-amber)', fontWeight: 600, fontSize: '0.85rem' }}
                    >
                      ⚡{l.xp.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(79,142,247,0.08), rgba(124,58,237,0.08))',
              border: '1px solid rgba(79,142,247,0.2)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: '1.3rem' }}>🤖</span>
              <h4 style={{ margin: 0 }}>AI Platform Insights</h4>
              <AIBadge />
            </div>
            <div className="grid-3">
              {[
                {
                  title: 'Peak Learning Hours',
                  value: '7–9 PM',
                  insight:
                    'Most students study in the evening. Consider scheduling live sessions here.',
                },
                {
                  title: 'Dropout Risk',
                  value: '23 students',
                  insight: 'Students inactive for 14+ days. Send re-engagement nudges.',
                },
                {
                  title: 'Top Content Gap',
                  value: 'DevOps',
                  insight:
                    'High search volume, no matching course. Consider adding a CI/CD course.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                  }}
                >
                  <p
                    style={{
                      margin: '0 0 4px',
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      margin: '0 0 8px',
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      color: 'var(--accent-primary)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {item.value}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    {item.insight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
