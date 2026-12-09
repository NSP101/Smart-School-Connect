import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck, CalendarCheck, FileText, MessageSquare, BookOpen, Clock, Megaphone } from 'lucide-react';
import Sidebar, { NavItem } from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/teacher/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'My Classes', path: '/teacher/classes', icon: <Users size={18} /> },
  { label: 'Students', path: '/teacher/students', icon: <UserCheck size={18} /> },
  { label: 'Attendance', path: '/teacher/attendance', icon: <CalendarCheck size={18} /> },
  { label: 'Marks Entry', path: '/teacher/marks', icon: <FileText size={18} /> },
  { label: 'Feedback', path: '/teacher/feedback', icon: <MessageSquare size={18} /> },
  { label: 'Assignments', path: '/teacher/assignments', icon: <BookOpen size={18} /> },
  { label: 'Timetable', path: '/teacher/timetable', icon: <Clock size={18} /> },
  { label: 'Announcements', path: '/teacher/announcements', icon: <Megaphone size={18} /> },
];

const breadcrumbMap: Record<string, string[]> = {
  '/teacher/dashboard': ['Teacher', 'Dashboard'],
  '/teacher/classes': ['Teacher', 'My Classes'],
  '/teacher/students': ['Teacher', 'Students'],
  '/teacher/attendance': ['Teacher', 'Attendance'],
  '/teacher/marks': ['Teacher', 'Marks Entry'],
  '/teacher/feedback': ['Teacher', 'Feedback'],
  '/teacher/assignments': ['Teacher', 'Assignments'],
  '/teacher/timetable': ['Teacher', 'Timetable'],
  '/teacher/announcements': ['Teacher', 'Announcements'],
};

export default function TeacherLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar navItems={navItems} collapsed={collapsed} onToggle={() => setCollapsed(p => !p)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} breadcrumb={breadcrumbMap[location.pathname] || ['Teacher']} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
