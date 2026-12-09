import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CalendarDays, MessageSquare, BarChart2, ChevronDown, ChevronRight, TrendingUp, Bell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import { mockStudents } from '../../data/mockStudents';
import { mockParents } from '../../data/mockParents';
import { mockRankCards } from '../../data/mockExams';
import { mockFeedback } from '../../data/mockFeedback';
import { mockAnnouncements, mockAssignments } from '../../data/mockAnnouncements';
import { mockMonthlyAttendance } from '../../data/mockAttendance';
import { formatDate, getDaysUntil } from '../../utils';

const parent = mockParents[0];
const children = mockStudents.filter(s => parent.childrenIds.includes(s.id));

const attendanceData = mockMonthlyAttendance.map(m => ({
  month: m.month,
  percentage: Math.round((m.present / m.total) * 100),
}));

export default function ParentDashboard() {
  const [selectedChildId, setSelectedChildId] = useState(children[0].id);
  const selectedChild = children.find(c => c.id === selectedChildId) || children[0];
  const latestRC = mockRankCards.find(rc => rc.studentId === selectedChildId && rc.examinationName === 'Mid Term Examination');
  const feedbacks = mockFeedback.filter(f => f.studentId === selectedChildId).slice(0, 2);
  const pendingAssignments = mockAssignments.filter(a => a.status === 'Active').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-accent-500 to-primary rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Avatar name={parent.name} size="xl" className="bg-white/20 text-white border-2 border-white/30" />
        <div className="flex-1">
          <p className="text-white/70 text-sm">Welcome,</p>
          <h2 className="text-2xl font-bold">{parent.name}</h2>
          <p className="text-white/70 text-sm mt-1">{parent.occupation} · {parent.email}</p>
        </div>
        <div className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 border border-white/20">
          <p className="text-white/60 text-xs mb-1">Children</p>
          <p className="text-2xl font-black">{children.length}</p>
          <p className="text-white/60 text-xs">Enrolled</p>
        </div>
      </div>

      {/* Child Selector */}
      {children.length > 1 && (
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-4">
          <p className="text-sm font-semibold text-slate-700 mb-3">Viewing data for:</p>
          <div className="flex flex-wrap gap-2">
            {children.map(c => (
              <button key={c.id} onClick={() => setSelectedChildId(c.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all ${selectedChildId === c.id ? 'bg-primary text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                <Avatar name={c.name} size="xs" className={selectedChildId === c.id ? 'bg-white/20 text-white' : ''} />
                <div className="text-left">
                  <p className="text-sm font-semibold leading-tight">{c.name}</p>
                  <p className="text-xs opacity-70">Class {c.class}-{c.section}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value="92%" subtitle={selectedChild.name} icon={<CalendarDays size={20} className="text-primary" />} iconBg="bg-primary-50" />
        <StatCard title="Overall %" value={latestRC ? `${latestRC.overallPercentage.toFixed(1)}%` : 'N/A'} subtitle="Mid Term" icon={<BarChart2 size={20} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Class Rank" value={latestRC ? `#${latestRC.classRank}` : 'N/A'} subtitle="of 32 students" icon={<Award size={20} className="text-warning" />} iconBg="bg-amber-50" />
        <StatCard title="Feedback" value={feedbacks.length} subtitle="from teachers" icon={<MessageSquare size={20} className="text-secondary-500" />} iconBg="bg-secondary-500/10" />
      </div>

      {/* Attendance Trend */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Attendance Trend</h3>
            <span className="text-xs text-slate-400">Jun–Nov 2026</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={attendanceData}>
              <defs>
                <linearGradient id="colorPct" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[85, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Area type="monotone" dataKey="percentage" stroke="#4F46E5" fill="url(#colorPct)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Latest Result Summary */}
        {latestRC && (
          <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Latest Results</h3>
              <Link to="/parent/rank-card" className="text-xs text-primary font-medium flex items-center gap-1">Full card <ChevronRight size={12} /></Link>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { l: 'Total', v: `${latestRC.totalMarks}/${latestRC.maxTotalMarks}` },
                { l: 'Percentage', v: `${latestRC.overallPercentage.toFixed(1)}%` },
                { l: 'Grade', v: latestRC.overallGrade },
              ].map(({ l, v }) => (
                <div key={l} className="bg-primary-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-400">{l}</p>
                  <p className="text-lg font-bold text-primary">{v}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {latestRC.subjectMarks.map(sm => (
                <div key={sm.subjectId} className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 w-28 flex-shrink-0">{sm.subjectName.split(' ')[0]}</span>
                  <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                    <div className="bg-primary rounded-full h-1.5 transition-all" style={{ width: `${sm.percentage}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 w-10 text-right">{sm.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Feedback + Announcements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Teacher Feedback</h3>
            <Link to="/parent/feedback" className="text-xs text-primary font-medium flex items-center gap-1">View all <ChevronRight size={12} /></Link>
          </div>
          {feedbacks.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8">No feedback available</p>
          ) : (
            <div className="space-y-3">
              {feedbacks.map(fb => (
                <div key={fb.id} className="p-3 border border-slate-100 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar name={fb.teacherName} size="xs" />
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{fb.teacherName} · {fb.subjectName}</p>
                      <p className="text-xs text-slate-400">{formatDate(fb.date)}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{fb.overallRemarks}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">School Announcements</h3>
          </div>
          <div className="space-y-3">
            {mockAnnouncements.filter(a => a.targetAudience.includes('all') || a.targetAudience.includes('parent')).slice(0, 4).map(ann => (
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
