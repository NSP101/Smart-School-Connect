import { Link } from 'react-router-dom';
import { Award, CalendarDays, BookOpen, BarChart2, TrendingUp, Star, Bell, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import { mockStudents } from '../../data/mockStudents';
import { mockRankCards } from '../../data/mockExams';
import { mockFeedback } from '../../data/mockFeedback';
import { mockAnnouncements, mockAssignments } from '../../data/mockAnnouncements';
import { mockMonthlyAttendance } from '../../data/mockAttendance';
import { formatDate, getDaysUntil } from '../../utils';

const student = mockStudents[0];
const latestRC = mockRankCards.find(rc => rc.studentId === 'STU001' && rc.examinationName === 'Mid Term Examination');
const feedbacks = mockFeedback.filter(f => f.studentId === 'STU001').slice(0, 2);
const upcoming = mockAssignments.filter(a => a.status === 'Active').slice(0, 3);

const perfData = latestRC?.subjectMarks.map(sm => ({
  subject: sm.subjectName.split(' ')[0],
  marks: sm.marksObtained,
  max: sm.maxMarks,
})) || [];

export default function StudentDashboard() {
  const totalAtt = mockMonthlyAttendance.reduce((s, m) => s + m.present, 0);
  const totalDays = mockMonthlyAttendance.reduce((s, m) => s + m.total, 0);
  const attPct = Math.round((totalAtt / totalDays) * 100);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary to-secondary-500 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Avatar name={student.name} size="xl" className="bg-white/20 text-white border-2 border-white/30" />
        <div className="flex-1">
          <p className="text-white/70 text-sm mb-0.5">Welcome back,</p>
          <h2 className="text-2xl font-bold">{student.name}</h2>
          <div className="flex flex-wrap gap-3 mt-2 text-sm text-white/80">
            <span>Class {student.class} – {student.section}</span>
            <span>•</span>
            <span>Roll No. {student.rollNumber}</span>
            <span>•</span>
            <span>{student.academicYear}</span>
          </div>
        </div>
        <div className="bg-white/10 rounded-xl px-4 py-3 text-center backdrop-blur-sm border border-white/20">
          <p className="text-white/60 text-xs">Class Rank</p>
          <p className="text-3xl font-black">#3</p>
          <p className="text-white/60 text-xs">of 32</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value={`${attPct}%`} subtitle="This year" icon={<CalendarDays size={20} className="text-primary" />} iconBg="bg-primary-50" trend={{ value: 2, label: 'vs last month' }} />
        <StatCard title="Average Marks" value="80.8%" subtitle="Mid Term" icon={<BarChart2 size={20} className="text-accent-500" />} iconBg="bg-accent-500/10" trend={{ value: 4.6, label: 'vs Unit Test 1' }} />
        <StatCard title="Class Rank" value="#3" subtitle="of 32 students" icon={<Star size={20} className="text-warning" />} iconBg="bg-amber-50" trend={{ value: 1, label: 'improved' }} />
        <StatCard title="Pending Tasks" value={upcoming.length} subtitle="assignments due" icon={<BookOpen size={20} className="text-secondary-500" />} iconBg="bg-secondary-500/10" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'View Rank Card', path: '/student/rank-card', icon: <Award size={20} />, color: 'text-primary bg-primary-50 hover:bg-primary-100' },
          { label: 'Attendance', path: '/student/attendance', icon: <CalendarDays size={20} />, color: 'text-accent-500 bg-accent-500/10 hover:bg-accent-500/20' },
          { label: 'Assignments', path: '/student/assignments', icon: <BookOpen size={20} />, color: 'text-secondary-500 bg-secondary-500/10 hover:bg-secondary-500/20' },
          { label: 'Timetable', path: '/student/timetable', icon: <TrendingUp size={20} />, color: 'text-warning bg-amber-50 hover:bg-amber-100' },
        ].map(a => (
          <Link key={a.path} to={a.path} className={`flex flex-col items-center gap-2 py-4 rounded-2xl font-medium text-sm transition-colors ${a.color}`}>
            {a.icon}
            <span>{a.label}</span>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Subject Performance</h3>
            <span className="text-xs text-slate-400">Mid Term</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={perfData} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="marks" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Pending Assignments</h3>
            <Link to="/student/assignments" className="text-xs text-primary font-medium flex items-center gap-1">View all <ChevronRight size={12} /></Link>
          </div>
          <div className="space-y-3">
            {upcoming.map(a => {
              const days = getDaysUntil(a.dueDate);
              return (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <BookOpen size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">{a.title}</p>
                    <p className="text-xs text-slate-400">{a.subjectName} • {a.teacherName}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${days <= 3 ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-700'}`}>
                    {days}d left
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feedback + Announcements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Recent Teacher Feedback</h3>
          </div>
          <div className="space-y-3">
            {feedbacks.map(fb => (
              <div key={fb.id} className="p-3 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar name={fb.teacherName} size="xs" />
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{fb.teacherName}</p>
                    <p className="text-xs text-slate-400">{fb.subjectName} • {formatDate(fb.date)}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{fb.overallRemarks}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Announcements</h3>
            <Link to="/student/announcements" className="text-xs text-primary font-medium flex items-center gap-1">View all <ChevronRight size={12} /></Link>
          </div>
          <div className="space-y-3">
            {mockAnnouncements.filter(a => a.targetAudience.includes('all') || a.targetAudience.includes('student')).slice(0, 3).map(ann => (
              <div key={ann.id} className="flex gap-3 p-3 bg-slate-50 rounded-xl">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ann.priority === 'High' ? 'bg-red-500' : ann.priority === 'Medium' ? 'bg-amber-500' : 'bg-green-500'}`} />
                <div>
                  <p className="text-sm font-medium text-slate-700">{ann.title}</p>
                  <p className="text-xs text-slate-400">{formatDate(ann.publishedAt || ann.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
