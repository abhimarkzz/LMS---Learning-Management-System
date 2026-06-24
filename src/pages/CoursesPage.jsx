import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { COURSES_DATA } from '../data/seed';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { SectionHeader, Badge, Tabs, EmptyState } from '../components/common/UI';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const CATEGORIES = ['All', 'AI & ML', 'Web Dev', 'Data Science', 'Security', 'Cloud', 'Design'];

// ── Presenter: Course Card
function CourseCard({ course, isEnrolled, onEnroll, onView }) {
  return (
    <div className="course-card" onClick={() => onView(course.id)}>
      <div className="course-thumb" style={{ background: course.color }}>
        <span
          style={{
            fontSize: '3rem',
            filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
            animation: 'float 3s ease-in-out infinite',
          }}
        >
          {course.emoji}
        </span>
      </div>
      <div className="course-body">
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <Badge variant="blue">{course.category}</Badge>
          <Badge
            variant={
              course.level === 'Beginner'
                ? 'green'
                : course.level === 'Intermediate'
                  ? 'amber'
                  : 'rose'
            }
          >
            {course.level}
          </Badge>
        </div>
        <h3 style={{ margin: '0 0 6px', fontSize: '0.95rem', lineHeight: 1.3 }}>{course.title}</h3>
        <p
          style={{
            margin: '0 0 12px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {course.description}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            marginBottom: 14,
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 10,
          }}
        >
          <span>👤 {course.instructor}</span>
          <span>📚 {course.lessons} lessons</span>
          <span>⭐ {course.rating}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`btn btn-sm ${isEnrolled ? 'btn-secondary' : 'btn-primary'}`}
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={(e) => {
              e.stopPropagation();
              if (!isEnrolled) onEnroll(course.id);
              else onView(course.id);
            }}
          >
            {isEnrolled ? '▶ Continue' : '+ Enroll Free'}
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              onView(course.id);
            }}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Container: Courses Catalog
function CoursesPage() {
  const { user, enrollCourse } = useAuth();
  const { addToast } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const filtered = useMemo(() => {
    let list = COURSES_DATA;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (level !== 'All') list = list.filter((c) => c.level === level);
    if (category !== 'All') list = list.filter((c) => c.category === category);
    if (sortBy === 'popular') list = [...list].sort((a, b) => b.enrolled - a.enrolled);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'lessons') list = [...list].sort((a, b) => b.lessons - a.lessons);
    return list;
  }, [search, level, category, sortBy]);

  const handleEnroll = (courseId) => {
    enrollCourse(courseId);
    addToast('Enrolled successfully! 🎉 Check My Learning.', 'success');
  };

  return (
    <div>
      <SectionHeader title="Course Catalog" subtitle={`${COURSES_DATA.length} courses available`} />

      {/* Filters */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 24,
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          className="form-input"
          placeholder="🔍  Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200, maxWidth: 320 }}
        />
        <select
          className="form-input"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          style={{ width: 150 }}
        >
          {LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <select
          className="form-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: 150 }}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          className="form-input"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ width: 150 }}
        >
          <option value="popular">Most Popular</option>
          <option value="rating">Top Rated</option>
          <option value="lessons">Most Content</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No courses found"
          message="Try adjusting your search or filters."
        />
      ) : (
        <div className="grid-auto">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isEnrolled={user?.enrolledCourses?.includes(course.id)}
              onEnroll={handleEnroll}
              onView={(id) => navigate(`/courses/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CoursesPage;
