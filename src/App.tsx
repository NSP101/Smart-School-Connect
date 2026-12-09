import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './routes/ProtectedRoute';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import ParentLayout from './layouts/ParentLayout';
import TeacherLayout from './layouts/TeacherLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';

// Common
import NotFound from './pages/common/NotFound';
import Settings from './pages/common/Settings';

// Student
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentPerformance from './pages/student/Performance';
import StudentRankCard from './pages/student/RankCard';
import StudentAttendance from './pages/student/Attendance';
import StudentAssignments from './pages/student/Assignments';
import StudentTimetable from './pages/student/Timetable';
import StudentAnnouncements from './pages/student/Announcements';
import StudentAIInsights from './pages/student/AIInsights';

// Parent
import ParentDashboard from './pages/parent/Dashboard';
import ParentChildProfile from './pages/parent/ChildProfile';
import ParentPerformance from './pages/parent/Performance';
import ParentRankCard from './pages/parent/RankCard';
import ParentTeacherFeedback from './pages/parent/TeacherFeedback';
import ParentAttendance from './pages/parent/Attendance';
import ParentHomework from './pages/parent/Homework';
import ParentSuggestions from './pages/parent/Suggestions';
import ParentAnnouncements from './pages/parent/Announcements';

// Teacher
import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherClasses from './pages/teacher/Classes';
import TeacherStudents from './pages/teacher/Students';
import TeacherAttendance from './pages/teacher/Attendance';
import TeacherMarks from './pages/teacher/Marks';
import TeacherFeedback from './pages/teacher/Feedback';
import TeacherAssignments from './pages/teacher/Assignments';
import TeacherTimetable from './pages/teacher/Timetable';
import TeacherAnnouncements from './pages/teacher/Announcements';

// Admin
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminTeachers from './pages/admin/Teachers';
import AdminParents from './pages/admin/Parents';
import AdminClasses from './pages/admin/Classes';
import AdminExaminations from './pages/admin/Examinations';
import AdminRankCards from './pages/admin/RankCards';
import AdminAnnouncements from './pages/admin/Announcements';
import AdminFeedbackManagement from './pages/admin/FeedbackManagement';
import AdminSettings from './pages/admin/Settings';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" richColors />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Student */}
          <Route path="/student" element={<ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="performance" element={<StudentPerformance />} />
            <Route path="rank-card" element={<StudentRankCard />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="timetable" element={<StudentTimetable />} />
            <Route path="announcements" element={<StudentAnnouncements />} />
            <Route path="ai-insights" element={<StudentAIInsights />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile-settings" element={<Settings />} />
          </Route>

          {/* Parent */}
          <Route path="/parent" element={<ProtectedRoute role="parent"><ParentLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/parent/dashboard" replace />} />
            <Route path="dashboard" element={<ParentDashboard />} />
            <Route path="child-profile" element={<ParentChildProfile />} />
            <Route path="performance" element={<ParentPerformance />} />
            <Route path="rank-card" element={<ParentRankCard />} />
            <Route path="feedback" element={<ParentTeacherFeedback />} />
            <Route path="attendance" element={<ParentAttendance />} />
            <Route path="homework" element={<ParentHomework />} />
            <Route path="suggestions" element={<ParentSuggestions />} />
            <Route path="announcements" element={<ParentAnnouncements />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Teacher */}
          <Route path="/teacher" element={<ProtectedRoute role="teacher"><TeacherLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/teacher/dashboard" replace />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="classes" element={<TeacherClasses />} />
            <Route path="students" element={<TeacherStudents />} />
            <Route path="attendance" element={<TeacherAttendance />} />
            <Route path="marks" element={<TeacherMarks />} />
            <Route path="feedback" element={<TeacherFeedback />} />
            <Route path="assignments" element={<TeacherAssignments />} />
            <Route path="timetable" element={<TeacherTimetable />} />
            <Route path="announcements" element={<TeacherAnnouncements />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="teachers" element={<AdminTeachers />} />
            <Route path="parents" element={<AdminParents />} />
            <Route path="classes" element={<AdminClasses />} />
            <Route path="examinations" element={<AdminExaminations />} />
            <Route path="rank-cards" element={<AdminRankCards />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="feedback" element={<AdminFeedbackManagement />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
