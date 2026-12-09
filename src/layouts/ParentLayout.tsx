import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, BarChart2, Award, CalendarDays, BookOpen, Megaphone, MessageSquare, Bell } from 'lucide-react';
import Sidebar, { NavItem } from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/parent/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Child Profile', path: '/parent/child-profile', icon: <User size={18} /> },
  { label: 'Performance', path: '/parent/performance', icon: <BarChart2 size={18} /> },
  { label: 'Rank Card', path: '/parent/rank-card', icon: <Award size={18} /> },
  { label: 'Teacher Feedback', path: '/parent/feedback', icon: <MessageSquare size={18} /> },
  { label: 'Attendance', path: '/parent/attendance', icon: <CalendarDays size={18} /> },
  { label: 'Homework', path: '/parent/homework', icon: <BookOpen size={18} /> },
  { label: 'Suggestions', path: '/parent/suggestions', icon: <Bell size={18} /> },
  { label: 'Announcements', path: '/parent/announcements', icon: <Megaphone size={18} /> },
];

const breadcrumbMap: Record<string, string[]> = {
  '/parent/dashboard': ['Parent', 'Dashboard'],
  '/parent/child-profile': ['Parent', 'Child Profile'],
  '/parent/performance': ['Parent', 'Academic Performance'],
  '/parent/rank-card': ['Parent', 'Rank Card'],
  '/parent/feedback': ['Parent', 'Teacher Feedback'],
  '/parent/attendance': ['Parent', 'Attendance'],
  '/parent/homework': ['Parent', 'Homework & Assignments'],
  '/parent/suggestions': ['Parent', 'Suggestions'],
  '/parent/announcements': ['Parent', 'Announcements'],
};

export default function ParentLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar navItems={navItems} collapsed={collapsed} onToggle={() => setCollapsed(p => !p)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} breadcrumb={breadcrumbMap[location.pathname] || ['Parent']} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
