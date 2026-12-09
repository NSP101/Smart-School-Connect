import { useState } from 'react';
import { MessageSquare, Star, TrendingUp, AlertCircle, Users, CheckSquare } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import { mockFeedback } from '../../data/mockFeedback';
import { formatDate } from '../../utils';

const feedbacks = mockFeedback.filter(f => f.studentId === 'STU001' && f.status === 'Published');

export default function ParentTeacherFeedback() {
  const [filterSubject, setFilterSubject] = useState('all');
  const subjects = ['all', ...Array.from(new Set(feedbacks.map(f => f.subjectName)))];
  const visible = feedbacks.filter(f => filterSubject === 'all' || f.subjectName === filterSubject);

  return (
    <div className="space-y-6">
      <PageHeader title="Teacher Feedback" subtitle="Detailed feedback from each subject teacher for Arjun Kumar" />

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {subjects.map(s => (
          <button key={s} onClick={() => setFilterSubject(s)}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors capitalize ${filterSubject === s ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/40'}`}>
            {s === 'all' ? 'All Subjects' : s}
          </button>
        ))}
      </div>

      {/* Feedback Cards */}
      <div className="space-y-5">
        {visible.map(fb => (
          <div key={fb.id} className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-4 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Avatar name={fb.teacherName} size="md" className="bg-white/20 text-white border border-white/20" />
                <div>
                  <p className="font-semibold text-white">{fb.teacherName}</p>
                  <p className="text-slate-300 text-xs">{fb.subjectName} Teacher</p>
                </div>
              </div>
              <span className="text-xs text-slate-300">{formatDate(fb.date)}</span>
            </div>

            <div className="p-5 grid sm:grid-cols-2 gap-4">
              {[
                { icon: <Star size={15} className="text-green-600" />, label: 'Strengths', value: fb.strengths, color: 'bg-green-50 border-green-100' },
                { icon: <TrendingUp size={15} className="text-amber-600" />, label: 'Areas for Improvement', value: fb.improvements, color: 'bg-amber-50 border-amber-100' },
                { icon: <Users size={15} className="text-blue-600" />, label: 'Classroom Behaviour', value: fb.behaviour, color: 'bg-blue-50 border-blue-100' },
                { icon: <Users size={15} className="text-purple-600" />, label: 'Participation', value: fb.participation, color: 'bg-purple-50 border-purple-100' },
                { icon: <CheckSquare size={15} className="text-indigo-600" />, label: 'Assignment Performance', value: fb.assignmentPerformance, color: 'bg-indigo-50 border-indigo-100' },
                { icon: <AlertCircle size={15} className="text-teal-600" />, label: 'Suggestions', value: fb.suggestions, color: 'bg-teal-50 border-teal-100' },
              ].map(item => (
                <div key={item.label} className={`p-3 rounded-xl border ${item.color}`}>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {item.icon}
                    <p className="text-xs font-bold text-slate-700">{item.label}</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="px-5 pb-5">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-1.5 mb-2">
                  <MessageSquare size={15} className="text-slate-600" />
                  <p className="text-xs font-bold text-slate-700">Overall Remarks</p>
                </div>
                <p className="text-sm text-slate-700 italic leading-relaxed">"{fb.overallRemarks}"</p>
              </div>
            </div>
          </div>
        ))}

        {visible.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-card border border-slate-100">
            <MessageSquare size={32} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No feedback available for this subject</p>
          </div>
        )}
      </div>
    </div>
  );
}
