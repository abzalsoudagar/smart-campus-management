import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { MainLayout } from './layouts/MainLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { StudentDashboard } from './pages/student/StudentDashboard'
import { StudentAcademics } from './pages/student/StudentAcademics'
import { StudentAttendance } from './pages/student/StudentAttendance'
import { StudentPerformance } from './pages/student/StudentPerformance'
import { StudentAIStudy } from './pages/student/StudentAIStudy'
import { StudentAIAssistant } from './pages/student/StudentAIAssistant'
import { StudentTimetable } from './pages/student/StudentTimetable'
import { StudentEvents } from './pages/student/StudentEvents'
import { StudentCareer } from './pages/student/StudentCareer'
import { StudentFeedback } from './pages/student/StudentFeedback'
import { StudentGrievances } from './pages/student/StudentGrievances'
import { StudentCampusMap } from './pages/student/StudentCampusMap'
import { StudentLostFound } from './pages/student/StudentLostFound'
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentSettings } from './pages/student/StudentSettings'
import { FacultyDashboard } from './pages/faculty/FacultyDashboard'
import { FacultyStudents } from './pages/faculty/FacultyStudents'
import { FacultyAttendance } from './pages/faculty/FacultyAttendance'
import { FacultyMarks } from './pages/faculty/FacultyMarks'
import { FacultyAssignments } from './pages/faculty/FacultyAssignments'
import { FacultyStudyMaterial } from './pages/faculty/FacultyStudyMaterial'
import { FacultyTimetable } from './pages/faculty/FacultyTimetable'
import { FacultyEvents } from './pages/faculty/FacultyEvents'
import { FacultyFeedback } from './pages/faculty/FacultyFeedback'
import { FacultyAnnouncements } from './pages/faculty/FacultyAnnouncements'
import { FacultyProfile } from './pages/faculty/FacultyProfile'
import { FacultySettings } from './pages/faculty/FacultySettings'
import { FacultyAIAssistant } from './pages/faculty/FacultyAIAssistant'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminStudents } from './pages/admin/AdminStudents'
import { AdminFaculty } from './pages/admin/AdminFaculty'
import { AdminDepartments } from './pages/admin/AdminDepartments'
import { AdminCourses } from './pages/admin/AdminCourses'
import { AdminAttendance } from './pages/admin/AdminAttendance'
import { AdminPerformance } from './pages/admin/AdminPerformance'
import { AdminEvents } from './pages/admin/AdminEvents'
import { AdminResources } from './pages/admin/AdminResources'
import { AdminPlacements } from './pages/admin/AdminPlacements'
import { AdminGrievances } from './pages/admin/AdminGrievances'
import { AdminAnalytics } from './pages/admin/AdminAnalytics'
import { AdminAIManagement } from './pages/admin/AdminAIManagement'
import { AdminReports } from './pages/admin/AdminReports'
import { AdminSettings } from './pages/admin/AdminSettings'
import { UnauthorizedPage } from './pages/UnauthorizedPage'
import { NotFoundPage } from './pages/NotFoundPage'

// Layouts

// Pages - Auth

// Pages - Student

// Pages - Faculty

// Pages - Admin

// Common

type Role = 'student' | 'faculty' | 'admin';

function RoleRoute({
  element,
  allowedRoles,
}: {
  element: React.ReactNode;
  allowedRoles: Role[];
}) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-bg">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-300" />
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(user.role as Role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <>{element}</>;
}

const STUDENT_ROUTES = [
  { path: '/student/dashboard', element: <StudentDashboard /> },
  { path: '/student/academics', element: <StudentAcademics /> },
  { path: '/student/attendance', element: <StudentAttendance /> },
  { path: '/student/performance', element: <StudentPerformance /> },
  { path: '/student/ai-study', element: <StudentAIStudy /> },
  { path: '/student/ai-assistant', element: <StudentAIAssistant /> },
  { path: '/student/timetable', element: <StudentTimetable /> },
  { path: '/student/events', element: <StudentEvents /> },
  { path: '/student/career', element: <StudentCareer /> },
  { path: '/student/feedback', element: <StudentFeedback /> },
  { path: '/student/grievances', element: <StudentGrievances /> },
  { path: '/student/campus-map', element: <StudentCampusMap /> },
  { path: '/student/lost-found', element: <StudentLostFound /> },
  { path: '/student/profile', element: <StudentProfile /> },
  { path: '/student/settings', element: <StudentSettings /> },
];

const FACULTY_ROUTES = [
  { path: '/faculty/dashboard', element: <FacultyDashboard /> },
  { path: '/faculty/students', element: <FacultyStudents /> },
  { path: '/faculty/attendance', element: <FacultyAttendance /> },
  { path: '/faculty/marks', element: <FacultyMarks /> },
  { path: '/faculty/assignments', element: <FacultyAssignments /> },
  { path: '/faculty/study-material', element: <FacultyStudyMaterial /> },
  { path: '/faculty/timetable', element: <FacultyTimetable /> },
  { path: '/faculty/events', element: <FacultyEvents /> },
  { path: '/faculty/feedback', element: <FacultyFeedback /> },
  { path: '/faculty/announcements', element: <FacultyAnnouncements /> },
  { path: '/faculty/ai-assistant', element: <FacultyAIAssistant /> },
  { path: '/faculty/profile', element: <FacultyProfile /> },
  { path: '/faculty/settings', element: <FacultySettings /> },
];

const ADMIN_ROUTES = [
  { path: '/admin/dashboard', element: <AdminDashboard /> },
  { path: '/admin/students', element: <AdminStudents /> },
  { path: '/admin/faculty', element: <AdminFaculty /> },
  { path: '/admin/departments', element: <AdminDepartments /> },
  { path: '/admin/courses', element: <AdminCourses /> },
  { path: '/admin/attendance', element: <AdminAttendance /> },
  { path: '/admin/performance', element: <AdminPerformance /> },
  { path: '/admin/events', element: <AdminEvents /> },
  { path: '/admin/resources', element: <AdminResources /> },
  { path: '/admin/placements', element: <AdminPlacements /> },
  { path: '/admin/grievances', element: <AdminGrievances /> },
  { path: '/admin/analytics', element: <AdminAnalytics /> },
  { path: '/admin/ai-management', element: <AdminAIManagement /> },
  { path: '/admin/reports', element: <AdminReports /> },
  { path: '/admin/settings', element: <AdminSettings /> },
];

const COMMON_ROUTES = [
  { path: '/profile', element: <StudentProfile /> },
  { path: '/settings', element: <SettingsByRole /> },
];

function SettingsByRole() {
  const { user } = useAuth();
  const role = user?.role || 'student';
  if (role === 'admin') return <AdminSettings />;
  if (role === 'faculty') return <FacultySettings />;
  return <StudentSettings />;
}

function DashboardRedirect() {
  const { user } = useAuth();
  const role = user?.role || 'student';
  const path = role === 'admin' ? '/admin/dashboard' : role === 'faculty' ? '/faculty/dashboard' : '/student/dashboard';
  return <Navigate to={path} replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-bg">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-300" />
      </div>
    );
  }
  if (user) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthLayout title="Welcome Back" subtitle="Sign in to your Smart Campus Management account">
              <LoginPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <AuthLayout title="Create Account" subtitle="Join the Smart Campus Management platform">
              <RegisterPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <AuthLayout title="Forgot Password" subtitle="Reset your Smart Campus Management password">
              <ForgotPasswordPage />
            </AuthLayout>
          </PublicRoute>
        }
      />

      {/* Protected routes - role-based layouts */}
      <Route element={<MainLayout />}>
        <Route
          path="/dashboard"
          element={
            <RoleRoute
              allowedRoles={['student', 'faculty', 'admin']}
              element={<DashboardRedirect />}
            />
          }
        />
        {/* Student */}
        {STUDENT_ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={<RoleRoute allowedRoles={['student']} element={r.element} />} />
        ))}
        {/* Faculty */}
        {FACULTY_ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={<RoleRoute allowedRoles={['faculty']} element={r.element} />} />
        ))}
        {/* Admin */}
        {ADMIN_ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={<RoleRoute allowedRoles={['admin']} element={r.element} />} />
        ))}
        {/* Common */}
        <Route path="/profile" element={<RoleRoute allowedRoles={['student', 'faculty', 'admin']} element={<StudentProfile />} />} />
        <Route path="/settings" element={<RoleRoute allowedRoles={['student', 'faculty', 'admin']} element={<SettingsByRole />} />} />
      </Route>

      {/* Error pages */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
