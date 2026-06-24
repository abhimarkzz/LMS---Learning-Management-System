import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUIZZES_DATA, COURSES_DATA } from '../data/seed';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ProgressBar, Badge, SectionHeader } from '../components/common/UI';

// ── Presenter: Timer
function QuizTimer({ seconds, total }) {
  const pct = (seconds / total) * 100;
  const isLow = seconds < 60;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          padding: '6px 14px',
          background: isLow ? 'rgba(244,63,94,0.1)' : 'var(--bg-elevated)',
          border: `1px solid ${isLow ? 'rgba(244,63,94,0.3)' : 'var(--border-subtle)'}`,
          borderRadius: 'var(--radius-full)',
          fontFamily: 'var(--font-mono)',
          fontSize: '1rem',
          fontWeight: 600,
          color: isLow ? 'var(--accent-rose)' : 'var(--text-primary)',
          animation: isLow && seconds <= 30 ? 'pulse-ring 1s infinite' : 'none',
          minWidth: 72,
          textAlign: 'center',
        }}
      >
        ⏱ {fmt(seconds)}
      </div>
      <div style={{ width: 80 }}>
        <ProgressBar value={pct} height={4} color={isLow ? 'var(--accent-rose)' : undefined} />
      </div>
    </div>
  );
}

// ── Presenter: Question Card
function QuestionCard({ question, index, total, selected, submitted, onSelect }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div style={{ flex: 1 }}>
          <ProgressBar value={index + 1} max={total} height={3} />
        </div>
      </div>

      <h3 style={{ marginBottom: 24, lineHeight: 1.5, fontSize: '1.05rem' }}>{question.text}</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {question.options.map((opt, i) => {
          let cls = 'quiz-option';
          if (submitted) {
            if (i === question.correct) cls += ' correct';
            else if (i === selected && selected !== question.correct) cls += ' wrong';
          } else if (i === selected) {
            cls += ' selected';
          }
          return (
            <div key={i} className={cls} onClick={() => !submitted && onSelect(i)}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  flexShrink: 0,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background:
                    submitted && i === question.correct
                      ? 'var(--accent-emerald)'
                      : submitted && i === selected && selected !== question.correct
                        ? 'var(--accent-rose)'
                        : i === selected
                          ? 'var(--accent-primary)'
                          : 'var(--bg-elevated)',
                  color:
                    (submitted &&
                      (i === question.correct ||
                        (i === selected && selected !== question.correct))) ||
                    i === selected
                      ? '#fff'
                      : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  transition: 'all 0.15s',
                }}
              >
                {['A', 'B', 'C', 'D'][i]}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                {opt}
              </span>
              {submitted && i === question.correct && (
                <span
                  style={{ marginLeft: 'auto', color: 'var(--accent-emerald)', fontWeight: 700 }}
                >
                  ✓
                </span>
              )}
            </div>
          );
        })}
      </div>

      {submitted && question.explanation && (
        <div
          style={{
            marginTop: 16,
            padding: '14px 16px',
            background: 'rgba(16,185,129,0.06)',
            border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--accent-emerald)' }}>Explanation: </strong>
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Presenter: Result Screen
function QuizResult({ quiz, score, answers, passed, onRetry, onClose }) {
  const correct = answers.filter((a, i) => a === quiz.questions[i].correct).length;
  const total = quiz.questions.length;

  return (
    <div style={{ textAlign: 'center', padding: '20px 0' }}>
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          margin: '0 auto 20px',
          background: passed ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)',
          border: `2px solid ${passed ? 'var(--accent-emerald)' : 'var(--accent-rose)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
        }}
      >
        {passed ? '🏆' : '📚'}
      </div>
      <h2 style={{ marginBottom: 8 }}>{passed ? 'Quiz Passed!' : 'Keep Practicing'}</h2>
      <div
        style={{
          fontSize: '3rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          marginBottom: 4,
          background: passed
            ? 'linear-gradient(135deg, #10b981, #0ea5e9)'
            : 'linear-gradient(135deg, #f43f5e, #f59e0b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {score}%
      </div>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        {correct}/{total} questions correct · Passing score: {quiz.passingScore}%
      </p>

      <div
        style={{
          display: 'flex',
          gap: 10,
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: 32,
        }}
      >
        {quiz.questions.map((q, i) => (
          <div
            key={i}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: answers[i] === q.correct ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)',
              border: `2px solid ${answers[i] === q.correct ? 'var(--accent-emerald)' : 'var(--accent-rose)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: answers[i] === q.correct ? 'var(--accent-emerald)' : 'var(--accent-rose)',
            }}
          >
            {answers[i] === q.correct ? '✓' : '✕'}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={onRetry}>
          Retry Quiz
        </button>
        <button className="btn btn-primary" onClick={onClose}>
          Back to Quizzes
        </button>
      </div>
    </div>
  );
}

// ── Container: Active Quiz
function ActiveQuiz({ quiz, onComplete, onExit }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState(Array(quiz.questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit);
  const [phase, setPhase] = useState('quiz'); // 'quiz' | 'result'
  const [score, setScore] = useState(0);
  const timerRef = useRef(null);

  const question = quiz.questions[currentQ];
  const selectedAnswer = answers[currentQ];
  const isLast = currentQ === quiz.questions.length - 1;
  const allAnswered = answers.every((a) => a !== null);

  // Timer (useRef to avoid stale closure)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = useCallback(
    (idx) => {
      setAnswers((prev) => {
        const copy = [...prev];
        copy[currentQ] = idx;
        return copy;
      });
    },
    [currentQ],
  );

  const handleNext = () => {
    if (submitted) {
      setSubmitted(false);
      if (isLast) {
        handleFinish();
      } else {
        setCurrentQ((q) => q + 1);
      }
    } else {
      if (selectedAnswer === null) return;
      setSubmitted(true);
    }
  };

  const handleFinish = useCallback(() => {
    clearInterval(timerRef.current);
    const correct = answers.filter((a, i) => a === quiz.questions[i].correct).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    setScore(pct);
    setPhase('result');
    onComplete(pct);
  }, [answers, quiz, onComplete]);

  if (phase === 'result') {
    return (
      <QuizResult
        quiz={quiz}
        score={score}
        answers={answers}
        passed={score >= quiz.passingScore}
        onRetry={() => {
          setAnswers(Array(quiz.questions.length).fill(null));
          setCurrentQ(0);
          setSubmitted(false);
          setPhase('quiz');
          setTimeLeft(quiz.timeLimit);
        }}
        onClose={onExit}
      />
    );
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <h3 style={{ margin: 0, fontSize: '1rem' }}>{quiz.title}</h3>
        <QuizTimer seconds={timeLeft} total={quiz.timeLimit} />
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <QuestionCard
          question={question}
          index={currentQ}
          total={quiz.questions.length}
          selected={selectedAnswer}
          submitted={submitted}
          onSelect={handleSelect}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-ghost btn-sm" onClick={onExit}>
          ✕ Exit
        </button>
        <div style={{ display: 'flex', gap: 10 }}>
          {currentQ > 0 && !submitted && (
            <button className="btn btn-secondary btn-sm" onClick={() => setCurrentQ((q) => q - 1)}>
              ← Previous
            </button>
          )}
          {!submitted && !isLast && selectedAnswer !== null && (
            <button className="btn btn-secondary btn-sm" onClick={() => setCurrentQ((q) => q + 1)}>
              Skip →
            </button>
          )}
          <button
            className="btn btn-primary btn-sm"
            onClick={submitted && isLast ? handleFinish : handleNext}
            disabled={selectedAnswer === null && !submitted}
          >
            {submitted ? (isLast ? 'Finish Quiz' : 'Next Question →') : 'Check Answer'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Container: Quizzes List Page
function QuizzesPage() {
  const { user, submitQuizScore } = useAuth();
  const { addToast } = useApp();
  const navigate = useNavigate();
  const [activeQuiz, setActiveQuiz] = useState(null);

  const quizzesWithCourse = QUIZZES_DATA.map((q) => ({
    ...q,
    course: COURSES_DATA.find((c) => c.id === q.courseId),
    bestScore: user?.quizScores?.[q.id] || null,
    canAttempt: user?.enrolledCourses?.includes(q.courseId),
  }));

  const handleComplete = useCallback(
    (quizId, score) => {
      const result = submitQuizScore(quizId, score);
      const quiz = QUIZZES_DATA.find((q) => q.id === quizId);
      const passed = score >= (quiz?.passingScore || 70);
      addToast(
        passed
          ? `🎉 Passed with ${score}%! +${score * 2} XP earned`
          : `Score: ${score}%. Keep practicing!`,
        passed ? 'success' : 'warning',
        4000,
      );
    },
    [submitQuizScore, addToast],
  );

  if (activeQuiz) {
    return (
      <div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setActiveQuiz(null)}
          style={{ marginBottom: 20 }}
        >
          ← All Quizzes
        </button>
        <ActiveQuiz
          quiz={activeQuiz}
          onComplete={(score) => handleComplete(activeQuiz.id, score)}
          onExit={() => setActiveQuiz(null)}
        />
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title="Quizzes" subtitle="Test your knowledge and earn XP" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 20,
        }}
      >
        {quizzesWithCourse.map((quiz) => (
          <div key={quiz.id} className="card">
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  flexShrink: 0,
                  background: quiz.course?.color || 'var(--grad-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                }}
              >
                {quiz.course?.emoji || '📝'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{ margin: '0 0 3px', fontSize: '0.95rem' }}>{quiz.title}</h4>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {quiz.course?.title}
                </p>
              </div>
              {quiz.bestScore !== null && (
                <Badge variant={quiz.bestScore >= quiz.passingScore ? 'green' : 'amber'}>
                  {quiz.bestScore}%
                </Badge>
              )}
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
              {quiz.description}
            </p>

            <div
              style={{
                display: 'flex',
                gap: 16,
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginBottom: 16,
                padding: '10px 0',
                borderTop: '1px solid var(--border-subtle)',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <span>📝 {quiz.questions.length} questions</span>
              <span>⏱ {Math.floor(quiz.timeLimit / 60)} minutes</span>
              <span>🎯 Pass: {quiz.passingScore}%</span>
            </div>

            {quiz.canAttempt ? (
              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setActiveQuiz(quiz)}
              >
                {quiz.bestScore !== null ? '↺ Retake Quiz' : '▶ Start Quiz'}
              </button>
            ) : (
              <div>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center', opacity: 0.6 }}
                  disabled
                >
                  🔒 Enroll to Unlock
                </button>
                <p
                  style={{
                    textAlign: 'center',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    marginTop: 8,
                  }}
                >
                  Enroll in{' '}
                  <span
                    style={{ color: 'var(--accent-primary)', cursor: 'pointer' }}
                    onClick={() => navigate(`/courses/${quiz.courseId}`)}
                  >
                    {quiz.course?.title}
                  </span>{' '}
                  first
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuizzesPage;
