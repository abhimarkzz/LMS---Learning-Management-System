import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA, LEADERBOARD, ANNOUNCEMENTS } from '../data/seed';
import {
  StatCard,
  ProgressBar,
  Avatar,
  Badge,
  SectionHeader,
  AIBadge,
} from '../components/common/UI';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

// ── Presenter: AI Insight Card
function AIInsightCard({ user, enrolledCourses }) {
  const topCourse = enrolledCourses.find((c) => user.progress[c.id] > 0);
  const progress = topCourse ? user.progress[topCourse.id] : 0;

  const insights = [
    `You're ${progress}% through "${topCourse?.title || 'your courses'}" — keep the momentum!`,
    `Your ${user.streak}-day streak is in the top 15% of learners. Don't break it!`,
    `Based on your pace, you'll complete your current course in ~${Math.max(1, Math.round((100 - progress) / 8))} weeks.`,
  ];

  const insight = insights[Math.floor(Date.now() / 1000) % insights.length];

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(79,142,247,0.08), rgba(124,58,237,0.08))',
        border: '1px solid rgba(79,142,247,0.2)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: 'var(--grad-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.1rem',
          flexShrink: 0,
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        🤖
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            AI Learning Coach
          </span>
          <AIBadge />
        </div>
        <p
          style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}
        >
          {insight}
        </p>
      </div>
    </div>
  );
}

// ── Presenter: Course Card (student view)
function EnrolledCourseCard({ course, progress, onContinue }) {
  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={() => onContinue(course.id)}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: course.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.4rem',
            flexShrink: 0,
          }}
        >
          {course.emoji}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4
            style={{
              margin: '0 0 2px',
              fontSize: '0.9rem',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {course.title}
          </h4>
          <p style={{ margin: '0 0 10px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {course.instructor}
          </p>
          <ProgressBar value={progress} max={100} height={5} showLabel />
        </div>
      </div>
      <button
        className="btn btn-primary btn-sm"
        style={{ marginTop: 14, width: '100%', justifyContent: 'center' }}
        onClick={(e) => {
          e.stopPropagation();
          onContinue(course.id);
        }}
      >
        {progress === 0 ? 'Start Learning' : progress >= 100 ? '✓ Completed' : 'Continue'}
      </button>
    </div>
  );
}

// ── Presenter: Weekly Activity Chart
function WeeklyChart({ data }) {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      return (
        <div
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            borderRadius: 8,
            padding: '8px 12px',
          }}
        >
          <p
            style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}
          >
            {payload[0].value}h studied
          </p>
        </div>
      );
    }
    return null;
  };
  return (
    <div className="chart-wrap">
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
        Weekly Study Hours
      </p>
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f8ef7" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#4f8ef7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="hours"
            stroke="#4f8ef7"
            strokeWidth={2}
            fill="url(#studyGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Container: Dashboard
function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activityData, setActivityData] = useState([]);

  const enrolledCourses = COURSES_DATA.filter((c) => user?.enrolledCourses?.includes(c.id));
  const avgProgress = enrolledCourses.length
    ? Math.round(
        enrolledCourses.reduce((s, c) => s + (user?.progress?.[c.id] || 0), 0) /
          enrolledCourses.length,
      )
    : 0;

  // Derived state: completed count
  const completedCount = enrolledCourses.filter((c) => (user?.progress?.[c.id] || 0) >= 100).length;
  const quizCount = Object.keys(user?.quizScores || {}).length;
  const avgQuizScore = quizCount
    ? Math.round(Object.values(user?.quizScores || {}).reduce((s, v) => s + v, 0) / quizCount)
    : 0;

  useEffect(() => {
    // Simulate weekly data from sessionStorage cache
    const key = `study_activity_${user?.id}`;
    const cached = sessionStorage.getItem(key);
    if (cached) {
      setActivityData(JSON.parse(cached));
    } else {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const generated = days.map((day) => ({
        day,
        hours: +(Math.random() * 3 + 0.5).toFixed(1),
      }));
      sessionStorage.setItem(key, JSON.stringify(generated));
      setActivityData(generated);
    }
  }, [user?.id]);

  const stats = [
    {
      label: 'Enrolled Courses',
      value: enrolledCourses.length,
      icon: '📚',
      trend: 0,
      color: 'var(--accent-primary)',
    },
    {
      label: 'Avg Progress',
      value: `${avgProgress}%`,
      icon: '📈',
      trend: 12,
      color: 'var(--accent-teal)',
    },
    {
      label: 'Total XP',
      value: user?.xp?.toLocaleString() || '0',
      icon: '⚡',
      trend: 24,
      color: 'var(--accent-amber)',
    },
    {
      label: 'Quiz Average',
      value: quizCount ? `${avgQuizScore}%` : '—',
      icon: '🎯',
      trend: 5,
      color: 'var(--accent-emerald)',
    },
  ];

  return (
    <div>
      {/* Welcome header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
          <Avatar initials={user?.avatar} color={user?.avatarColor} size={48} />
          <div>
            <h1 style={{ margin: 0, fontSize: '1.6rem' }}>
              Good{' '}
              {new Date().getHours() < 12
                ? 'morning'
                : new Date().getHours() < 17
                  ? 'afternoon'
                  : 'evening'}
              , {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              You're on a{' '}
              <strong style={{ color: 'var(--accent-rose)' }}>🔥 {user?.streak}-day streak</strong>.
              Keep it going!
            </p>
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div style={{ marginBottom: 24 }}>
        <AIInsightCard user={user} enrolledCourses={enrolledCourses} />
      </div>

      {/* Stats grid */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {stats.map((s, i) => (
          <StatCard key={i} {...s} trendLabel="this month" />
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* My Courses */}
        <div>
          <SectionHeader
            title="My Courses"
            action={
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/courses')}>
                Browse more
              </button>
            }
          />
          {enrolledCourses.length === 0 ? (
            <div className="card">
              <div className="empty-state" style={{ padding: '30px 0' }}>
                <div className="empty-icon">📚</div>
                <h4>No courses yet</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  Browse the catalog and enroll in your first course.
                </p>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/courses')}>
                  Explore Courses
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {enrolledCourses.slice(0, 3).map((course) => (
                <EnrolledCourseCard
                  key={course.id}
                  course={course}
                  progress={user?.progress?.[course.id] || 0}
                  onContinue={(id) => navigate(`/my-courses/${id}`)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Weekly activity */}
          {activityData.length > 0 && <WeeklyChart data={activityData} />}

          {/* Announcements */}
          <div>
            <SectionHeader title="Announcements" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ANNOUNCEMENTS.slice(0, 2).map((a) => (
                <div key={a.id} className="card" style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color:
                          a.type === 'new'
                            ? 'var(--accent-emerald)'
                            : a.type === 'feature'
                              ? 'var(--accent-primary)'
                              : 'var(--accent-amber)',
                      }}
                    >
                      {a.type === 'new' ? '🆕 NEW' : a.type === 'feature' ? '✨ FEATURE' : 'ℹ INFO'}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {a.date}
                    </span>
                  </div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '0.875rem' }}>{a.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard preview */}
      <SectionHeader
        title="Leaderboard"
        subtitle="Top learners this month"
        action={
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/leaderboard')}>
            View all
          </button>
        }
      />
      <div className="card" style={{ padding: '8px 0' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Learner</th>
              <th>XP Points</th>
              <th>Courses</th>
            </tr>
          </thead>
          <tbody>
            {LEADERBOARD.slice(0, 3).map((l) => (
              <tr key={l.rank}>
                <td>
                  <span
                    style={{
                      fontWeight: 700,
                      color:
                        l.rank === 1
                          ? 'var(--accent-amber)'
                          : l.rank === 2
                            ? 'var(--text-secondary)'
                            : 'var(--accent-amber)',
                    }}
                  >
                    {l.rank === 1 ? '🥇' : l.rank === 2 ? '🥈' : '🥉'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar initials={l.avatar} color={l.color} size={28} />
                    <span
                      style={{
                        color: 'var(--text-primary)',
                        fontWeight: l.name === user?.name ? 600 : 400,
                      }}
                    >
                      {l.name} {l.name === user?.name && '(You)'}
                    </span>
                  </div>
                </td>
                <td>
                  <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>
                    ⚡ {l.xp.toLocaleString()}
                  </span>
                </td>
                <td>{l.courses} courses</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardPage;
