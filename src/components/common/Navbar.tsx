import { useState } from 'react';
import { Menu, Bell, Search, ChevronDown, Settings, User, LogOut } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { mockNotifications } from '../../data/mockAnnouncements';
import Avatar from './Avatar';
import { formatDate } from '../../utils';

interface NavbarProps {
  onMenuClick: () => void;
  breadcrumb?: string[];
}

export default function Navbar({ onMenuClick, breadcrumb }: NavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unread = mockNotifications.filter(n => n.userId === user?.id && !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const prefix = user?.role;
  const settingsPath = `/${prefix}/settings`;
  const profilePath = `/${prefix}/profile`;

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center px-4 gap-3 flex-shrink-0 relative z-30">
      {/* Mobile menu button */}
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600">
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="hidden sm:flex items-center gap-1.5 text-sm flex-1 min-w-0">
        {breadcrumb?.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-slate-300">/</span>}
            <span className={i === breadcrumb.length - 1 ? 'text-slate-800 font-medium' : 'text-slate-400'}>{crumb}</span>
          </span>
        ))}
      </div>

      <div className="flex-1 lg:hidden" />

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 w-56">
        <Search size={15} className="text-slate-400" />
        <input placeholder="Search..." className="bg-transparent text-sm outline-none w-full text-slate-700 placeholder-slate-400" />
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(p => !p); setProfileOpen(false); }}
          className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-12 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <span className="font-semibold text-sm text-slate-800">Notifications</span>
              <span className="text-xs text-primary font-medium cursor-pointer">Mark all read</span>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
              {mockNotifications.filter(n => n.userId === user?.id).slice(0, 5).map(n => (
                <div key={n.id} className={`px-4 py-3 hover:bg-slate-50 cursor-pointer ${!n.read ? 'bg-primary-50/40' : ''}`}>
                  <p className="text-sm font-medium text-slate-700">{n.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                  <p className="text-xs text-slate-300 mt-1">{formatDate(n.createdAt)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={() => { setProfileOpen(p => !p); setNotifOpen(false); }}
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          {user && <Avatar name={user.name} size="sm" />}
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-slate-700 leading-tight">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize leading-tight">{user?.role}</p>
          </div>
          <ChevronDown size={14} className="text-slate-400" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-12 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-1">
            <Link to={profilePath} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
              <User size={15} /> Profile
            </Link>
            <Link to={settingsPath} onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
              <Settings size={15} /> Settings
            </Link>
            <div className="border-t border-slate-100 mt-1 pt-1">
              <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                <LogOut size={15} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
