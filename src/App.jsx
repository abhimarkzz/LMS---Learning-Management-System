import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute, GuestRoute } from './routes/ProtectedRoute';
import AppLayout from './components/common/AppLayout';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ToastContainer } from './components/common/UI';
import { LoadingScreen } from './components/common/UI';

// Lazy-loaded pages (code splitting)
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'));
const QuizzesPage = lazy(() => import('./pages/QuizzesPage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const { LeaderboardPage, MyCoursesPage } = {
  LeaderboardPage: lazy(() =>
    import('./pages/OtherPages').then((m) => ({ default: m.LeaderboardPage })),
  ),
  MyCoursesPage: lazy(() =>
    import('./pages/OtherPages').then((m) => ({ default: m.MyCoursesPage })),
  ),
};

// Wrapper: protected page inside layout
function LayoutPage({ children, requireAdmin = false }) {
  return (
    <ProtectedRoute requireAdmin={requireAdmin}>
      <AppLayout>
        <ErrorBoundary compact>
          <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
        </ErrorBoundary>
      </AppLayout>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AuthProvider>
          <ErrorBoundary>
            <Suspense fallback={<LoadingScreen message="Loading LearnAI..." />}>
              <Routes>
                {/* ── Public / Guest Routes ── */}
                <Route
                  path="/login"
                  element={
                    <GuestRoute>
                      <LoginPage />
                    </GuestRoute>
                  }
                />

                {/* ── Student Routes (basic + dynamic + nested) ── */}
                <Route
                  path="/dashboard"
                  element={
                    <LayoutPage>
                      <DashboardPage />
                    </LayoutPage>
                  }
                />

                {/* Courses: basic + dynamic route */}
                <Route path="/courses">
                  <Route
                    index
                    element={
                      <LayoutPage>
                        <CoursesPage />
                      </LayoutPage>
                    }
                  />
                  {/* Dynamic route: /courses/:courseId */}
                  <Route
                    path=":courseId"
                    element={
                      <LayoutPage>
                        <CourseDetailPage />
                      </LayoutPage>
                    }
                  />
                </Route>

                {/* My Courses: basic + dynamic (nested) */}
                <Route path="/my-courses">
                  <Route
                    index
                    element={
                      <LayoutPage>
                        <MyCoursesPage />
                      </LayoutPage>
                    }
                  />
                  {/* Dynamic: /my-courses/:courseId — reuses CourseDetailPage */}
                  <Route
                    path=":courseId"
                    element={
                      <LayoutPage>
                        <CourseDetailPage />
                      </LayoutPage>
                    }
                  />
                </Route>

                <Route
                  path="/quizzes"
                  element={
                    <LayoutPage>
                      <QuizzesPage />
                    </LayoutPage>
                  }
                />
                <Route
                  path="/progress"
                  element={
                    <LayoutPage>
                      <ProgressPage />
                    </LayoutPage>
                  }
                />
                <Route
                  path="/certificates"
                  element={
                    <LayoutPage>
                      <CertificatesPage />
                    </LayoutPage>
                  }
                />
                <Route
                  path="/leaderboard"
                  element={
                    <LayoutPage>
                      <LeaderboardPage />
                    </LayoutPage>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <LayoutPage>
                      <ProfilePage />
                    </LayoutPage>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <LayoutPage>
                      <ProfilePage />
                    </LayoutPage>
                  }
                />

                {/* ── Admin Routes (protected: requireAdmin) ── */}
                <Route
                  path="/admin"
                  element={
                    <LayoutPage requireAdmin>
                      <AdminDashboard />
                    </LayoutPage>
                  }
                />
                {/* Nested admin routes */}
                <Route path="/admin">
                  <Route
                    path="courses"
                    element={
                      <LayoutPage requireAdmin>
                        <AdminDashboard />
                      </LayoutPage>
                    }
                  />
                  <Route
                    path="students"
                    element={
                      <LayoutPage requireAdmin>
                        <AdminDashboard />
                      </LayoutPage>
                    }
                  />
                  <Route
                    path="quizzes"
                    element={
                      <LayoutPage requireAdmin>
                        <AdminDashboard />
                      </LayoutPage>
                    }
                  />
                  <Route
                    path="analytics"
                    element={
                      <LayoutPage requireAdmin>
                        <AdminDashboard />
                      </LayoutPage>
                    }
                  />
                  <Route
                    path="reports"
                    element={
                      <LayoutPage requireAdmin>
                        <AdminDashboard />
                      </LayoutPage>
                    }
                  />
                  <Route
                    path="settings"
                    element={
                      <LayoutPage requireAdmin>
                        <ProfilePage />
                      </LayoutPage>
                    }
                  />
                </Route>

                {/* ── Fallback / 404 ── */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route
                  path="*"
                  element={
                    <div
                      style={{
                        minHeight: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        gap: 16,
                        padding: 24,
                      }}
                    >
                      <div style={{ fontSize: '4rem' }}>🌌</div>
                      <h2>Page not found</h2>
                      <p style={{ color: 'var(--text-muted)' }}>
                        The page you're looking for doesn't exist.
                      </p>
                      <button className="btn btn-primary" onClick={() => window.history.back()}>
                        ← Go Back
                      </button>
                    </div>
                  }
                />
              </Routes>
            </Suspense>

            {/* Global toast container */}
            <ToastContainer />
          </ErrorBoundary>
        </AuthProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
