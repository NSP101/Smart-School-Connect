import { Users, GraduationCap, UserCircle, BookOpen, TrendingUp, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import { mockStudents } from '../../data/mockStudents';
import { mockTeachers } from '../../data/mockTeachers';
import { mockParents } from '../../data/mockParents';
import { mockClasses } from '../../data/mockClasses';
import { mockRankCards } from '../../data/mockExams';
import { mockAnnouncements } from '../../data/mockAnnouncements';
import { formatDate } from '../../utils';

const enrollmentData = [
  { class: 'Class 8', students: 71 }, { class: 'Class 9', students: 68 }, { class: 'Class 10', students: 62 },
];
const attendanceTrend = [
  { month: 'Jun', pct: 94 }, { month: 'Jul', pct: 92 }, { month: 'Aug', pct: 91 }, { month: 'Sep', pct: 93 }, { month: 'Oct', pct: 95 }, { month: 'Nov', pct: 92 },
];
const gradeDistrib = [
  { name: 'A+', value: 15, color: '#16A34A' }, { name: 'A', value: 28, color: '#4F46E5' }, { name: 'B+', value: 20, color: '#0D9488' }, { name: 'B', value: 10, color: '#D97706' }, { name: 'C', value: 7, color: '#DC2626' },
];
const pendingApprovals = mockRankCards.filter(rc => rc.status === 'Draft' || rc.status === 'Pending Approval');

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">School Administration</h2>
        <p className="text-slate-300 text-sm">Green Valley International School · Academic Year 2026–27</p>
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-300">
          <span>December 9, 2026</span>
          <span>•</span>
          <span>Wednesday</span>
          <span>•</span>
          <span>Term 2 in progress</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={mockStudents.length} subtitle="across all classes" icon={<GraduationCap size={20} className="text-primary" />} iconBg="bg-primary-50" trend={{ value: 5, label: 'vs last year' }} />
        <StatCard title="Total Teachers" value={mockTeachers.length} subtitle="active faculty" icon={<Users size={20} className="text-secondary-500" />} iconBg="bg-secondary-500/10" />
        <StatCard title="Total Parents" value={mockParents.length} subtitle="registered" icon={<UserCircle size={20} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Total Classes" value={mockClasses.length} subtitle="active sections" icon={<BookOpen size={20} className="text-warning" />} iconBg="bg-amber-50" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={attendanceTrend}>
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[85, 100]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Area type="monotone" dataKey="pct" stroke="#4F46E5" fill="url(#attGrad)" strokeWidth={2} name="Attendance %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={gradeDistrib} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {gradeDistrib.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Enrollment */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Student Enrollment by Class</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={enrollmentData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="class" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Bar dataKey="students" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pending Actions */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Pending Actions</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-100">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-amber-600" />
                <span className="text-sm font-medium text-amber-800">Rank Card Approvals</span>
              </div>
              <Link to="/admin/rank-cards" className="text-xs text-amber-700 font-semibold flex items-center gap-1">
                {pendingApprovals.length} pending <ChevronRight size={12} />
              </Link>
            </div>
            {mockAnnouncements.filter(a => a.status === 'Draft').length > 0 && (
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                <span className="text-sm font-medium text-blue-800">Draft Announcements</span>
                <Link to="/admin/announcements" className="text-xs text-blue-700 font-semibold flex items-center gap-1">Review <ChevronRight size={12} /></Link>
              </div>
            )}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-sm font-medium text-slate-700">Final Exam Upcoming</span>
              <span className="text-xs text-slate-500">Dec 15</span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Recent Announcements</p>
            {mockAnnouncements.slice(0, 3).map(ann => (
              <div key={ann.id} className="flex items-center gap-2 py-2 border-b border-slate-50 last:border-0">
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${ann.priority === 'High' ? 'bg-red-500' : 'bg-amber-500'}`} />
                <p className="text-sm text-slate-700 flex-1 truncate">{ann.title}</p>
                <StatusBadge status={ann.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
