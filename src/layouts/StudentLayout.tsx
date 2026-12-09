import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, BarChart2, Award, CalendarDays, BookOpen, Clock, Megaphone, Lightbulb } from 'lucide-react';
import Sidebar, { NavItem } from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Profile', path: '/student/profile', icon: <User size={18} /> },
  { label: 'Performance', path: '/student/performance', icon: <BarChart2 size={18} /> },
  { label: 'Rank Card', path: '/student/rank-card', icon: <Award size={18} /> },
  { label: 'Attendance', path: '/student/attendance', icon: <CalendarDays size={18} /> },
  { label: 'Assignments', path: '/student/assignments', icon: <BookOpen size={18} /> },
  { label: 'Timetable', path: '/student/timetable', icon: <Clock size={18} /> },
  { label: 'Announcements', path: '/student/announcements', icon: <Megaphone size={18} /> },
  { label: 'AI Insights', path: '/student/ai-insights', icon: <Lightbulb size={18} /> },
];

const breadcrumbMap: Record<string, string[]> = {
  '/student/dashboard': ['Student', 'Dashboard'],
  '/student/profile': ['Student', 'Profile'],
  '/student/performance': ['Student', 'Academic Performance'],
  '/student/rank-card': ['Student', 'Rank Card'],
  '/student/attendance': ['Student', 'Attendance'],
  '/student/assignments': ['Student', 'Assignments'],
  '/student/timetable': ['Student', 'Timetable'],
  '/student/announcements': ['Student', 'Announcements'],
  '/student/ai-insights': ['Student', 'AI Insights'],
};

export default function StudentLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar navItems={navItems} collapsed={collapsed} onToggle={() => setCollapsed(p => !p)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} breadcrumb={breadcrumbMap[location.pathname] || ['Student']} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
