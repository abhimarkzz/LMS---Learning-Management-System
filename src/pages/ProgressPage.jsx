import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA, QUIZZES_DATA } from '../data/seed';
import { SectionHeader, ProgressBar, Badge, StatCard } from '../components/common/UI';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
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
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</p>
        {payload.map((p, i) => (
          <p
            key={i}
            style={{ margin: '2px 0 0', fontSize: '0.875rem', color: p.color, fontWeight: 600 }}
          >
            {p.name}: {p.value}
            {typeof p.value === 'number' && p.name.toLowerCase().includes('%') ? '' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function ProgressPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [monthlyData, setMonthlyData] = useState([]);

  const enrolledCourses = COURSES_DATA.filter((c) => user?.enrolledCourses?.includes(c.id));
  const completedCourses = enrolledCourses.filter((c) => (user?.progress?.[c.id] || 0) >= 100);
  const inProgressCourses = enrolledCourses.filter((c) => {
    const p = user?.progress?.[c.id] || 0;
    return p > 0 && p < 100;
  });

  const quizzesTaken = QUIZZES_DATA.filter((q) => user?.quizScores?.[q.id] !== undefined);
  const avgQuizScore = quizzesTaken.length
    ? Math.round(quizzesTaken.reduce((s, q) => s + user.quizScores[q.id], 0) / quizzesTaken.length)
    : 0;

  // Load/generate monthly study data from localStorage
  useEffect(() => {
    const key = `monthly_progress_${user?.id}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setMonthlyData(JSON.parse(cached));
    } else {
      const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
      const generated = months.map((m, i) => ({
        month: m,
        hours: Math.round(Math.random() * 20 + 5),
        xp: Math.round(Math.random() * 600 + 200),
        quizScore: Math.round(Math.random() * 30 + 60),
      }));
      localStorage.setItem(key, JSON.stringify(generated));
      setMonthlyData(generated);
    }
  }, [user?.id]);

  // Skill radar data derived from enrolled categories
  const skillData = [
    { skill: 'AI & ML', score: user?.progress?.['c1'] || 0 },
    { skill: 'Web Dev', score: user?.progress?.['c2'] || 0 },
    { skill: 'Data Science', score: user?.progress?.['c3'] || 0 },
    { skill: 'Security', score: user?.progress?.['c4'] || 0 },
    { skill: 'Cloud', score: user?.progress?.['c5'] || 0 },
    { skill: 'Design', score: user?.progress?.['c6'] || 0 },
  ];

  return (
    <div>
      <SectionHeader title="Progress Tracker" subtitle="Your learning journey at a glance" />

      {/* Top stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        <StatCard
          label="Courses Enrolled"
          value={enrolledCourses.length}
          icon="📚"
          color="var(--accent-primary)"
          trend={enrolledCourses.length > 0 ? 100 : 0}
        />
        <StatCard
          label="Completed"
          value={completedCourses.length}
          icon="✅"
          color="var(--accent-emerald)"
          trend={completedCourses.length > 0 ? 50 : 0}
        />
        <StatCard
          label="Quizzes Passed"
          value={quizzesTaken.filter((q) => user.quizScores[q.id] >= q.passingScore).length}
          icon="🎯"
          color="var(--accent-amber)"
        />
        <StatCard
          label="Avg Quiz Score"
          value={quizzesTaken.length ? `${avgQuizScore}%` : '—'}
          icon="📊"
          color="var(--accent-violet)"
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Course progress list */}
        <div>
          <SectionHeader title="Course Progress" />
          {enrolledCourses.length === 0 ? (
            <div className="card">
              <div className="empty-state" style={{ padding: '30px 0' }}>
                <div className="empty-icon">📚</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  Enroll in courses to track your progress.
                </p>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/courses')}>
                  Browse Courses
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {enrolledCourses.map((course) => {
                const prog = user?.progress?.[course.id] || 0;
                return (
                  <div
                    key={course.id}
                    className="card"
                    style={{ padding: '16px 20px', cursor: 'pointer' }}
                    onClick={() => navigate(`/courses/${course.id}`)}
                  >
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          background: course.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                          flexShrink: 0,
                        }}
                      >
                        {course.emoji}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            margin: 0,
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            color: 'var(--text-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {course.title}
                        </p>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {course.level} · {course.duration}
                        </p>
                      </div>
                      <Badge variant={prog >= 100 ? 'green' : prog > 0 ? 'blue' : 'violet'}>
                        {prog >= 100 ? '✓ Done' : prog > 0 ? 'In Progress' : 'Not Started'}
                      </Badge>
                    </div>
                    <ProgressBar value={prog} height={6} showLabel />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: 8,
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>
                        {Math.round((prog / 100) * course.lessons)} / {course.lessons} lessons
                      </span>
                      <span>{prog}% complete</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Skill radar */}
        <div>
          <SectionHeader title="Skill Map" />
          <div className="card chart-wrap">
            <p
              style={{
                margin: '0 0 16px',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontWeight: 600,
              }}
            >
              Domain Proficiency (%)
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={skillData}>
                <PolarGrid stroke="var(--border-subtle)" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                />
                <Radar
                  name="Progress"
                  dataKey="score"
                  stroke="#4f8ef7"
                  fill="#4f8ef7"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Quiz performance */}
          {quizzesTaken.length > 0 && (
            <div className="card chart-wrap" style={{ marginTop: 16 }}>
              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  fontWeight: 600,
                }}
              >
                Quiz Scores
              </p>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart
                  data={quizzesTaken.map((q) => ({
                    name: q.title.replace(' Quiz', ''),
                    score: user.quizScores[q.id],
                    pass: q.passingScore,
                  }))}
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="score" fill="#4f8ef7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Monthly trend */}
      {monthlyData.length > 0 && (
        <>
          <SectionHeader
            title="Learning Trends"
            subtitle="Study hours and XP earned over 6 months"
          />
          <div className="card chart-wrap" style={{ marginBottom: 28 }}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '0.8rem', color: 'var(--text-muted)' }} />
                <Line
                  type="monotone"
                  dataKey="hours"
                  name="Study Hours"
                  stroke="#4f8ef7"
                  strokeWidth={2}
                  dot={{ fill: '#4f8ef7', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="quizScore"
                  name="Quiz Score %"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* In-progress courses nudge */}
      {inProgressCourses.length > 0 && (
        <>
          <SectionHeader title="Resume Learning" subtitle="Pick up where you left off" />
          <div className="grid-3">
            {inProgressCourses.map((course) => (
              <div
                key={course.id}
                className="card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/my-courses/${course.id}`)}
              >
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: course.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      flexShrink: 0,
                    }}
                  >
                    {course.emoji}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {course.title}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {user.progress[course.id]}% complete
                    </p>
                  </div>
                </div>
                <ProgressBar value={user.progress[course.id]} height={5} />
                <button
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
                >
                  Continue →
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ProgressPage;
