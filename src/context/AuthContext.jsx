import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { USERS_DATA } from '../data/seed';

const AuthContext = createContext(null);

const SESSION_KEY = 'lms_session';
const USERS_KEY = 'lms_users';

// Storage helpers
const getStoredUsers = () => {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : USERS_DATA;
  } catch {
    return USERS_DATA;
  }
};

const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to persist users:', e);
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(getStoredUsers);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session from sessionStorage (useEffect + browser storage requirement)
  useEffect(() => {
    try {
      const session = sessionStorage.getItem(SESSION_KEY);
      if (session) {
        const parsed = JSON.parse(session);
        // Refresh user data from users array in case it was updated
        const freshUsers = getStoredUsers();
        const freshUser = freshUsers.find((u) => u.id === parsed.id);
        if (freshUser) {
          setUser(freshUser);
          setUsers(freshUsers);
        }
      }
    } catch (e) {
      sessionStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  // Persist users to localStorage whenever they change
  useEffect(() => {
    saveUsers(users);
  }, [users]);

  const login = useCallback(
    (email, password) => {
      setError(null);
      const found = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
      );
      if (!found) {
        const err = 'Invalid email or password.';
        setError(err);
        return { success: false, error: err };
      }
      setUser(found);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: found.id }));
      return { success: true, user: found };
    },
    [users],
  );

  const logout = useCallback(() => {
    setUser(null);
    setError(null);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const updateUser = useCallback((updatedData) => {
    setUsers((prev) => {
      const next = prev.map((u) => (u.id === updatedData.id ? { ...u, ...updatedData } : u));
      return next;
    });
    setUser((prev) => ({ ...prev, ...updatedData }));
    // Also update session
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: updatedData.id }));
  }, []);

  const enrollCourse = useCallback(
    (courseId) => {
      if (!user) return;
      const already = user.enrolledCourses.includes(courseId);
      if (already) return;
      const updated = {
        ...user,
        enrolledCourses: [...user.enrolledCourses, courseId],
        progress: { ...user.progress, [courseId]: 0 },
      };
      updateUser(updated);
    },
    [user, updateUser],
  );

  const updateProgress = useCallback(
    (courseId, percent) => {
      if (!user) return;
      const updated = {
        ...user,
        progress: { ...user.progress, [courseId]: percent },
        totalHours: user.totalHours + 0.5,
        xp: user.xp + Math.floor(percent * 0.5),
      };
      updateUser(updated);
    },
    [user, updateUser],
  );

  const submitQuizScore = useCallback(
    (quizId, score) => {
      if (!user) return;
      const updated = {
        ...user,
        quizScores: { ...user.quizScores, [quizId]: score },
        xp: user.xp + score * 2,
      };
      updateUser(updated);
      return updated;
    },
    [user, updateUser],
  );

  const awardCertificate = useCallback(
    (courseId, courseName) => {
      if (!user) return;
      const cert = {
        id: `cert_${courseId}_${Date.now()}`,
        courseId,
        courseName,
        issuedAt: new Date().toISOString(),
        credentialId: `LMS-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
      };
      const updated = {
        ...user,
        certificates: [...(user.certificates || []), cert],
        completedCourses: [...(user.completedCourses || []), courseId],
      };
      updateUser(updated);
      return cert;
    },
    [user, updateUser],
  );

  // Derived state
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';
  const isAuthenticated = !!user;

  const value = {
    user,
    users,
    loading,
    error,
    isAdmin,
    isStudent,
    isAuthenticated,
    login,
    logout,
    updateUser,
    enrollCourse,
    updateProgress,
    submitQuizScore,
    awardCertificate,
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
