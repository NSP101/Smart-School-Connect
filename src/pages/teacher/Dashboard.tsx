import { Link } from 'react-router-dom';
import { Users, CalendarCheck, FileText, MessageSquare, ChevronRight, Clock, BookOpen } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import { mockTeachers } from '../../data/mockTeachers';
import { mockStudents } from '../../data/mockStudents';
import { mockFeedback } from '../../data/mockFeedback';
import { mockAnnouncements } from '../../data/mockAnnouncements';
import { mockTimetable } from '../../data/mockClasses';
import { formatDate } from '../../utils';

const teacher = mockTeachers[0];
const myStudents = mockStudents.filter(s => s.class === '10' && s.section === 'A');
const myFeedbacks = mockFeedback.filter(f => f.teacherId === teacher.id);
const todayTimetable = mockTimetable.filter(t => t.teacherId === teacher.id && t.day === 'Wednesday' && !t.isBreak);

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-secondary-500 to-primary rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Avatar name={teacher.name} size="xl" className="bg-white/20 text-white border-2 border-white/30" />
        <div className="flex-1">
          <p className="text-white/70 text-sm">Good morning,</p>
          <h2 className="text-2xl font-bold">{teacher.name}</h2>
          <div className="flex flex-wrap gap-3 mt-1 text-sm text-white/80">
            <span>{teacher.subjects.join(' & ')}</span>
            <span>•</span>
            <span>Employee ID: {teacher.employeeId}</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {teacher.isClassTeacher && (
              <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">Class Teacher: {teacher.classTeacherOf}</span>
            )}
            <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">{teacher.experience} Experience</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={myStudents.length} subtitle="in my classes" icon={<Users size={20} className="text-primary" />} iconBg="bg-primary-50" />
        <StatCard title="My Classes" value={teacher.classes.length} subtitle="assigned" icon={<BookOpen size={20} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Feedback Given" value={myFeedbacks.length} subtitle="this term" icon={<MessageSquare size={20} className="text-secondary-500" />} iconBg="bg-secondary-500/10" />
        <StatCard title="Subjects" value={teacher.subjects.length} subtitle="teaching" icon={<FileText size={20} className="text-warning" />} iconBg="bg-amber-50" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Timetable */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Today's Schedule (Wed)</h3>
            <Link to="/teacher/timetable" className="text-xs text-primary font-medium flex items-center gap-1">Full schedule <ChevronRight size={12} /></Link>
          </div>
          {todayTimetable.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8">No classes today</p>
          ) : (
            <div className="space-y-2">
              {todayTimetable.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <Clock size={15} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-700">{t.subjectName}</p>
                    <p className="text-xs text-slate-400">Class {t.classId.replace('CLS001', '10-A').replace('CLS002', '10-B')}</p>
                  </div>
                  <span className="text-xs text-slate-500">{t.startTime}–{t.endTime}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Mark Attendance', path: '/teacher/attendance', icon: <CalendarCheck size={22} />, color: 'bg-green-50 text-green-700 hover:bg-green-100' },
              { label: 'Enter Marks', path: '/teacher/marks', icon: <FileText size={22} />, color: 'bg-primary-50 text-primary hover:bg-primary-100' },
              { label: 'Give Feedback', path: '/teacher/feedback', icon: <MessageSquare size={22} />, color: 'bg-secondary-500/10 text-secondary-500 hover:bg-secondary-500/20' },
              { label: 'View Students', path: '/teacher/students', icon: <Users size={22} />, color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
            ].map(a => (
              <Link key={a.path} to={a.path} className={`flex flex-col items-center gap-2 py-5 rounded-2xl font-medium text-sm transition-colors ${a.color}`}>
                {a.icon}
                <span>{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Recent Feedback Given</h3>
          <Link to="/teacher/feedback" className="text-xs text-primary font-medium flex items-center gap-1">View all <ChevronRight size={12} /></Link>
        </div>
        <div className="space-y-3">
          {myFeedbacks.slice(0, 3).map(fb => {
            const student = myStudents.find(s => s.id === fb.studentId);
            return (
              <div key={fb.id} className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl">
                <Avatar name={student?.name || 'S'} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700">{student?.name}</p>
                  <p className="text-xs text-slate-400">{fb.subjectName} · {formatDate(fb.date)}</p>
                </div>
                <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-lg font-medium">Published</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Announcements */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">School Announcements</h3>
        <div className="space-y-3">
          {mockAnnouncements.filter(a => a.targetAudience.includes('all') || a.targetAudience.includes('teacher')).slice(0, 3).map(ann => (
            <div key={ann.id} className="flex gap-3 p-3 bg-slate-50 rounded-xl">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ann.priority === 'High' ? 'bg-red-500' : 'bg-amber-500'}`} />
              <div>
                <p className="text-sm font-medium text-slate-700">{ann.title}</p>
                <p className="text-xs text-slate-400">{formatDate(ann.publishedAt || ann.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
