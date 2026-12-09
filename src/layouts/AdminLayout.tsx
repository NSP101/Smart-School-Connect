import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Users, UserCircle, BookOpen, FileText, Award, Megaphone, MessageSquare, Settings } from 'lucide-react';
import Sidebar, { NavItem } from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Students', path: '/admin/students', icon: <GraduationCap size={18} /> },
  { label: 'Teachers', path: '/admin/teachers', icon: <Users size={18} /> },
  { label: 'Parents', path: '/admin/parents', icon: <UserCircle size={18} /> },
  { label: 'Classes', path: '/admin/classes', icon: <BookOpen size={18} /> },
  { label: 'Examinations', path: '/admin/examinations', icon: <FileText size={18} /> },
  { label: 'Rank Cards', path: '/admin/rank-cards', icon: <Award size={18} /> },
  { label: 'Announcements', path: '/admin/announcements', icon: <Megaphone size={18} /> },
  { label: 'Feedback', path: '/admin/feedback', icon: <MessageSquare size={18} /> },
  { label: 'Settings', path: '/admin/settings', icon: <Settings size={18} /> },
];

const breadcrumbMap: Record<string, string[]> = {
  '/admin/dashboard': ['Admin', 'Dashboard'],
  '/admin/students': ['Admin', 'Students'],
  '/admin/teachers': ['Admin', 'Teachers'],
  '/admin/parents': ['Admin', 'Parents'],
  '/admin/classes': ['Admin', 'Classes & Subjects'],
  '/admin/examinations': ['Admin', 'Examinations'],
  '/admin/rank-cards': ['Admin', 'Rank Card Approval'],
  '/admin/announcements': ['Admin', 'Announcements'],
  '/admin/feedback': ['Admin', 'Feedback Management'],
  '/admin/settings': ['Admin', 'School Settings'],
};

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar navItems={navItems} collapsed={collapsed} onToggle={() => setCollapsed(p => !p)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} breadcrumb={breadcrumbMap[location.pathname] || ['Admin']} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
