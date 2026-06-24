import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { COURSES_DATA } from '../data/seed';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ProgressBar, Badge, AIBadge } from '../components/common/UI';
import ErrorBoundary from '../components/common/ErrorBoundary';

// ── Presenter: Chapter list
function ChapterList({ chapters, currentChapter, onSelect, completedChapters }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {chapters.map((ch, idx) => {
        const isCompleted = completedChapters.includes(ch.id);
        const isCurrent = currentChapter?.id === ch.id;
        return (
          <div
            key={ch.id}
            onClick={() => onSelect(ch)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              background: isCurrent ? 'rgba(79,142,247,0.1)' : 'var(--bg-deep)',
              border: `1px solid ${isCurrent ? 'rgba(79,142,247,0.3)' : 'var(--border-subtle)'}`,
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isCompleted
                  ? 'var(--accent-emerald)'
                  : isCurrent
                    ? 'var(--accent-primary)'
                    : 'var(--bg-elevated)',
                color: isCompleted || isCurrent ? '#fff' : 'var(--text-muted)',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              {isCompleted ? '✓' : idx + 1}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.85rem',
                  fontWeight: isCurrent ? 600 : 400,
                  color: isCurrent ? 'var(--text-primary)' : 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {ch.title}
              </p>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {ch.lessons} lessons · {ch.duration}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Presenter: Video Player (simulated)
function VideoPlayer({ chapter, courseColor }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration] = useState(600); // 10 minutes simulated

  useEffect(() => {
    setPlaying(false);
    setElapsed(0);
  }, [chapter?.id]);

  useEffect(() => {
    let timer;
    if (playing) {
      timer = setInterval(() => {
        setElapsed((prev) => Math.min(prev + 1, duration));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [playing, duration]);

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const pct = (elapsed / duration) * 100;

  return (
    <div
      ref={videoRef}
      style={{
        background: `linear-gradient(135deg, ${courseColor || 'var(--bg-deep)'})`,
        borderRadius: 'var(--radius-lg)',
        aspectRatio: '16/9',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Simulated content */}
      <div style={{ textAlign: 'center', padding: 24 }}>
        <div
          style={{
            fontSize: '3.5rem',
            marginBottom: 12,
            animation: playing ? 'float 2s ease-in-out infinite' : 'none',
          }}
        >
          📹
        </div>
        <h3 style={{ color: '#fff', margin: '0 0 6px', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
          {chapter?.title}
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', margin: 0 }}>
          {chapter?.lessons} lessons · {chapter?.duration}
        </p>
      </div>

      {/* Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
          padding: '24px 16px 16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <div
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.2)',
              borderRadius: 4,
              height: 4,
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: '#fff',
                borderRadius: 4,
                transition: 'width 1s linear',
              }}
            />
          </div>
          <span
            style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', whiteSpace: 'nowrap' }}
          >
            {fmt(elapsed)} / {fmt(duration)}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setPlaying((p) => !p)}
            style={{
              background: '#fff',
              color: '#000',
              border: 'none',
              borderRadius: 6,
              padding: '6px 16px',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            {playing ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            onClick={() => {
              setElapsed(0);
              setPlaying(false);
            }}
            style={{
              background: 'rgba(255,255,255,0.15)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 6,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            ↺ Restart
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Container: Course Detail
function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user, enrollCourse, updateProgress, awardCertificate } = useAuth();
  const { addToast } = useApp();

  const course = COURSES_DATA.find((c) => c.id === courseId);
  const isEnrolled = user?.enrolledCourses?.includes(courseId);
  const progress = user?.progress?.[courseId] || 0;

  const [currentChapter, setCurrentChapter] = useState(course?.chapters?.[0]);
  const [completedChapters, setCompletedChapters] = useState([]);

  // Load completed chapters from localStorage
  useEffect(() => {
    const key = `completed_chapters_${user?.id}_${courseId}`;
    const stored = localStorage.getItem(key);
    if (stored) setCompletedChapters(JSON.parse(stored));
  }, [user?.id, courseId]);

  if (!course) {
    return (
      <div className="empty-state">
        <div className="empty-icon">❓</div>
        <h3>Course not found</h3>
        <button className="btn btn-primary" onClick={() => navigate('/courses')}>
          Back to Catalog
        </button>
      </div>
    );
  }

  const handleEnroll = () => {
    enrollCourse(courseId);
    addToast('Enrolled! Start learning now 🎉', 'success');
  };

  const handleCompleteChapter = () => {
    if (!completedChapters.includes(currentChapter.id)) {
      const updated = [...completedChapters, currentChapter.id];
      setCompletedChapters(updated);
      const key = `completed_chapters_${user?.id}_${courseId}`;
      localStorage.setItem(key, JSON.stringify(updated));

      const newProgress = Math.round((updated.length / course.chapters.length) * 100);
      updateProgress(courseId, newProgress);
      addToast(`Chapter complete! +${Math.round(newProgress * 0.5)} XP`, 'success');

      if (newProgress >= 100) {
        const cert = awardCertificate(courseId, course.title);
        addToast(`🏆 Course complete! Certificate earned: ${cert.credentialId}`, 'success', 6000);
      }

      // Move to next chapter
      const idx = course.chapters.findIndex((c) => c.id === currentChapter.id);
      if (idx < course.chapters.length - 1) {
        setCurrentChapter(course.chapters[idx + 1]);
      }
    }
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 20,
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
        }}
      >
        <button
          onClick={() => navigate('/courses')}
          style={{ background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}
        >
          Courses
        </button>
        <span>›</span>
        <span style={{ color: 'var(--text-primary)' }}>{course.title}</span>
      </div>

      <div
        style={{ display: 'grid', gridTemplateColumns: isEnrolled ? '1fr 300px' : '1fr', gap: 24 }}
      >
        {/* Left: main content */}
        <div>
          {isEnrolled ? (
            <ErrorBoundary compact>
              <VideoPlayer chapter={currentChapter} courseColor={course.color} />
            </ErrorBoundary>
          ) : (
            <div
              style={{
                background: course.color,
                borderRadius: 'var(--radius-lg)',
                aspectRatio: '16/9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 12,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span style={{ fontSize: '4rem' }}>{course.emoji}</span>
              <h2
                style={{
                  color: '#fff',
                  textAlign: 'center',
                  padding: '0 24px',
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                }}
              >
                {course.title}
              </h2>
            </div>
          )}

          {/* Chapter controls */}
          {isEnrolled && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 16,
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px' }}>{currentChapter?.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {currentChapter?.lessons} lessons · {currentChapter?.duration}
                </p>
              </div>
              <button
                className={`btn btn-primary ${completedChapters.includes(currentChapter?.id) ? 'btn-secondary' : ''}`}
                onClick={handleCompleteChapter}
                disabled={completedChapters.includes(currentChapter?.id)}
              >
                {completedChapters.includes(currentChapter?.id) ? '✓ Completed' : 'Mark Complete'}
              </button>
            </div>
          )}

          {/* Course info */}
          <div className="card" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <Badge variant="blue">{course.category}</Badge>
              <Badge variant="amber">{course.level}</Badge>
              {course.tags.map((t) => (
                <Badge key={t} variant="violet">
                  {t}
                </Badge>
              ))}
            </div>
            <h2 style={{ margin: '0 0 10px' }}>{course.title}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>{course.description}</p>

            <div className="grid-4" style={{ gap: 16, marginBottom: 20 }}>
              {[
                { icon: '👤', label: 'Instructor', value: course.instructor },
                { icon: '⏱', label: 'Duration', value: course.duration },
                { icon: '📚', label: 'Lessons', value: course.lessons },
                { icon: '⭐', label: 'Rating', value: `${course.rating}/5.0` },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    textAlign: 'center',
                    padding: '12px',
                    background: 'var(--bg-deep)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{item.icon}</div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: 2,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 600 }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {!isEnrolled && (
              <button
                className="btn btn-primary btn-lg"
                onClick={handleEnroll}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Enroll for Free — Start Learning
              </button>
            )}
          </div>
        </div>

        {/* Right: chapter list (enrolled only) */}
        {isEnrolled && (
          <div>
            <div className="card" style={{ position: 'sticky', top: 80 }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span
                    style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}
                  >
                    Course Progress
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)' }}>
                    {progress}%
                  </span>
                </div>
                <ProgressBar value={progress} height={8} />
              </div>
              <ChapterList
                chapters={course.chapters}
                currentChapter={currentChapter}
                completedChapters={completedChapters}
                onSelect={setCurrentChapter}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseDetailPage;
