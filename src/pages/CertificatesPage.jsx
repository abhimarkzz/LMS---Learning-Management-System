import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA } from '../data/seed';
import { useApp } from '../context/AppContext';
import { SectionHeader, EmptyState, Badge } from '../components/common/UI';

// ── Presenter: Certificate Card
function CertificateCard({ cert, course, userName, onShare }) {
  const cardRef = useRef(null);

  const issuedDate = new Date(cert.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      ref={cardRef}
      className="certificate"
      style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: 'absolute',
          top: -40,
          right: -40,
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: 'rgba(79,142,247,0.04)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'rgba(124,58,237,0.04)',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Certificate of Completion
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: 2 }}>
            CREDENTIAL ID
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--accent-primary)',
              fontWeight: 600,
            }}
          >
            {cert.credentialId}
          </div>
        </div>
      </div>

      {/* Course badge */}
      <div style={{ marginBottom: 20, textAlign: 'center' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            margin: '0 auto 12px',
            background: course?.color || 'var(--grad-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
        >
          {course?.emoji || '🎓'}
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 6,
          }}
        >
          This certifies that
        </div>
        <h2
          style={{
            margin: '0 0 6px',
            fontSize: '1.4rem',
            background: 'var(--grad-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {userName}
        </h2>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
          has successfully completed
        </div>
        <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
          {cert.courseName}
        </h3>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'var(--border-subtle)', margin: '20px 0' }} />

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>
            DATE ISSUED
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {issuedDate}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {course?.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="blue">
              {tag}
            </Badge>
          ))}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>
            VERIFICATION
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent-emerald)',
                animation: 'pulse-ring 2s infinite',
              }}
            />
            <span style={{ fontSize: '0.78rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
              Verified
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
        <button
          className="btn btn-primary btn-sm"
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => onShare(cert)}
        >
          🔗 Share
        </button>
        <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
          ⬇ Download PDF
        </button>
      </div>
    </div>
  );
}

// ── Container: Certificates Page
function CertificatesPage() {
  const { user } = useAuth();
  const { addToast } = useApp();
  const navigate = useNavigate();

  const certificates = user?.certificates || [];

  const handleShare = (cert) => {
    const shareUrl = `https://learnai.dev/verify/${cert.credentialId}`;
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => {
        addToast('Certificate link copied to clipboard! 🔗', 'success');
      })
      .catch(() => {
        addToast(`Share link: ${shareUrl}`, 'info');
      });
  };

  return (
    <div>
      <SectionHeader
        title="My Certificates"
        subtitle={`${certificates.length} certificate${certificates.length !== 1 ? 's' : ''} earned`}
      />

      {certificates.length === 0 ? (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {/* How to earn section */}
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                background: 'rgba(79,142,247,0.1)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: '2rem',
              }}
            >
              🏆
            </div>
            <h3 style={{ marginBottom: 8 }}>No certificates yet</h3>
            <p
              style={{
                color: 'var(--text-muted)',
                marginBottom: 24,
                maxWidth: 380,
                margin: '0 auto 24px',
              }}
            >
              Complete a course to earn a verifiable certificate of achievement. Certificates can be
              shared on LinkedIn and other platforms.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/courses')}>
              Browse Courses
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '24px 40px' }}>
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
              How to earn certificates
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { icon: '📚', step: '1', text: 'Enroll in any course' },
                { icon: '✅', step: '2', text: 'Complete all chapters' },
                { icon: '🏆', step: '3', text: 'Certificate auto-issued' },
              ].map((s) => (
                <div
                  key={s.step}
                  style={{
                    textAlign: 'center',
                    padding: '16px',
                    background: 'var(--bg-deep)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{s.icon}</div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      color: 'var(--accent-primary)',
                      fontWeight: 700,
                      marginBottom: 4,
                    }}
                  >
                    STEP {s.step}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            gap: 24,
          }}
        >
          {certificates.map((cert) => {
            const course = COURSES_DATA.find((c) => c.id === cert.courseId);
            return (
              <CertificateCard
                key={cert.id}
                cert={cert}
                course={course}
                userName={user.name}
                onShare={handleShare}
              />
            );
          })}
        </div>
      )}

      {/* Courses in progress that could lead to certificates */}
      {user?.enrolledCourses?.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <SectionHeader
            title="Certificates in Progress"
            subtitle="Complete these courses to earn your next certificate"
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {COURSES_DATA.filter(
              (c) => user.enrolledCourses.includes(c.id) && (user.progress?.[c.id] || 0) < 100,
            ).map((course) => {
              const prog = user.progress?.[course.id] || 0;
              return (
                <div
                  key={course.id}
                  className="card"
                  style={{
                    padding: '14px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: course.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.1rem',
                      flexShrink: 0,
                    }}
                  >
                    {course.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        margin: '0 0 6px',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {course.title}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            background: 'var(--bg-deep)',
                            borderRadius: 'var(--radius-full)',
                            height: 5,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${prog}%`,
                              height: '100%',
                              background: 'var(--grad-primary)',
                              borderRadius: 'var(--radius-full)',
                              transition: 'width 0.6s ease',
                            }}
                          />
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {prog}% · {100 - prog}% to go
                      </span>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm">Continue →</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default CertificatesPage;
