import { useNavigate } from 'react-router-dom';
import { LEADERBOARD, COURSES_DATA } from '../data/seed';
import { useAuth } from '../context/AuthContext';
import { SectionHeader, Avatar, Badge, ProgressBar } from '../components/common/UI';

// ── Leaderboard Page
export function LeaderboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <SectionHeader title="Global Leaderboard" subtitle="Top learners ranked by XP earned" />

      {/* Podium */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 16,
          marginBottom: 36,
          padding: '32px 0 0',
        }}
      >
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((l, i) => {
          const heights = [140, 180, 110];
          const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
          const colors = ['#c0c0c0', '#ffd700', '#cd7f32'];
          return (
            <div
              key={l.rank}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
            >
              <Avatar initials={l.avatar} color={l.color} size={i === 1 ? 52 : 40} />
              <p
                style={{
                  margin: 0,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                {l.name.split(' ')[0]}
              </p>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--accent-amber)' }}>
                ⚡ {l.xp.toLocaleString()}
              </p>
              <div
                style={{
                  width: 80,
                  height: heights[i],
                  background: `linear-gradient(180deg, ${colors[i]}22, ${colors[i]}11)`,
                  border: `2px solid ${colors[i]}44`,
                  borderRadius: '8px 8px 0 0',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  paddingTop: 12,
                  fontSize: '1.3rem',
                }}
              >
                {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Full table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Learner</th>
              <th>XP Points</th>
              <th>Courses</th>
              <th>Badge</th>
            </tr>
          </thead>
          <tbody>
            {LEADERBOARD.map((l) => {
              const isMe = l.name === user?.name;
              return (
                <tr
                  key={l.rank}
                  style={{ background: isMe ? 'rgba(79,142,247,0.05)' : 'transparent' }}
                >
                  <td>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: l.rank <= 3 ? 'var(--accent-amber)' : 'var(--text-muted)',
                      }}
                    >
                      {l.rank <= 3
                        ? l.rank === 1
                          ? '🥇'
                          : l.rank === 2
                            ? '🥈'
                            : '🥉'
                        : `#${l.rank}`}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar initials={l.avatar} color={l.color} size={30} />
                      <span
                        style={{
                          fontWeight: isMe ? 700 : 400,
                          color: isMe ? 'var(--accent-primary)' : 'var(--text-primary)',
                        }}
                      >
                        {l.name} {isMe && '(You)'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>
                      ⚡ {l.xp.toLocaleString()}
                    </span>
                  </td>
                  <td>{l.courses} completed</td>
                  <td>
                    <Badge
                      variant={
                        l.rank === 1
                          ? 'amber'
                          : l.rank === 2
                            ? 'blue'
                            : l.rank === 3
                              ? 'violet'
                              : 'green'
                      }
                    >
                      {l.rank === 1
                        ? 'Legend'
                        : l.rank === 2
                          ? 'Expert'
                          : l.rank === 3
                            ? 'Master'
                            : 'Learner'}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── My Courses Page (enrolled list)
export function MyCoursesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const enrolledCourses = COURSES_DATA.filter((c) => user?.enrolledCourses?.includes(c.id));

  return (
    <div>
      <SectionHeader
        title="My Learning"
        subtitle={`${enrolledCourses.length} course${enrolledCourses.length !== 1 ? 's' : ''} enrolled`}
        action={
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/courses')}>
            + Browse Courses
          </button>
        }
      />

      {enrolledCourses.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h4>No courses enrolled yet</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Start your learning journey by enrolling in a course.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/courses')}>
              Browse Catalog
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {enrolledCourses.map((course) => {
            const prog = user?.progress?.[course.id] || 0;
            const isComplete = prog >= 100;
            return (
              <div
                key={course.id}
                className="card"
                style={{ display: 'flex', gap: 20, alignItems: 'center', cursor: 'pointer' }}
                onClick={() => navigate(`/courses/${course.id}`)}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 16,
                    background: course.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    flexShrink: 0,
                  }}
                >
                  {course.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{course.title}</h3>
                    {isComplete && <Badge variant="green">✓ Complete</Badge>}
                  </div>
                  <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {course.instructor} · {course.duration} · {course.lessons} lessons
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <ProgressBar value={prog} height={6} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {prog}% done
                    </span>
                  </div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <button
                    className={`btn btn-sm ${isComplete ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/courses/${course.id}`);
                    }}
                  >
                    {isComplete ? '🔁 Review' : prog === 0 ? '▶ Start' : '▶ Continue'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
