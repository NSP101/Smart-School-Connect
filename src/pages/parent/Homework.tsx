import { BookOpen, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { mockAssignments, mockSubmissions } from '../../data/mockAnnouncements';
import { formatDate, getDaysUntil } from '../../utils';

export default function ParentHomework() {
  const getStatus = (aId: string) => mockSubmissions.find(s => s.assignmentId === aId);

  return (
    <div className="space-y-6">
      <PageHeader title="Homework & Assignments" subtitle="Monitor Arjun's assignments and submission status" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { l: 'Total', v: mockAssignments.length, color: 'text-primary bg-primary-50' },
          { l: 'Pending', v: mockAssignments.filter(a => a.status === 'Active' && !getStatus(a.id)?.submittedAt).length, color: 'text-amber-700 bg-amber-50' },
          { l: 'Submitted', v: mockSubmissions.filter(s => s.status === 'Submitted' || s.status === 'Graded').length, color: 'text-green-700 bg-green-50' },
          { l: 'Graded', v: mockSubmissions.filter(s => s.status === 'Graded').length, color: 'text-blue-700 bg-blue-50' },
        ].map(s => (
          <div key={s.l} className={`${s.color} rounded-2xl p-4 border border-slate-100`}>
            <p className="text-xs opacity-70">{s.l}</p>
            <p className="text-2xl font-bold">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {mockAssignments.map(a => {
          const sub = getStatus(a.id);
          const days = getDaysUntil(a.dueDate);
          const isSubmitted = sub?.status === 'Submitted' || sub?.status === 'Graded';
          const isActive = a.status === 'Active';

          return (
            <div key={a.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${isSubmitted ? 'bg-green-50' : isActive ? 'bg-primary-50' : 'bg-slate-100'}`}>
                  {isSubmitted ? <CheckCircle size={20} className="text-green-500" /> : isActive ? <BookOpen size={20} className="text-primary" /> : <BookOpen size={20} className="text-slate-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-semibold text-slate-800">{a.title}</h4>
                    <StatusBadge status={sub?.status || (isActive ? 'Pending' : 'Closed')} />
                  </div>
                  <p className="text-sm text-slate-500 mb-2">{a.subjectName} · {a.teacherName}</p>
                  <p className="text-sm text-slate-600">{a.description}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-400">
                    <span>Assigned: {formatDate(a.assignedDate)}</span>
                    <span className={isActive && days <= 3 ? 'text-red-500 font-semibold' : ''}>Due: {formatDate(a.dueDate)} {isActive ? `(${days}d left)` : ''}</span>
                    {a.maxMarks && <span>Max Marks: {a.maxMarks}</span>}
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  {sub?.marksObtained ? (
                    <div>
                      <p className="text-lg font-bold text-primary">{sub.marksObtained}/{a.maxMarks}</p>
                      <p className="text-xs text-slate-400">Marks</p>
                    </div>
                  ) : !isSubmitted && isActive ? (
                    <div className="flex items-center gap-1 text-amber-600 text-xs font-medium">
                      <AlertCircle size={12} /> Pending
                    </div>
                  ) : null}
                </div>
              </div>
              {sub?.feedback && (
                <div className="mt-3 p-3 bg-blue-50 rounded-xl">
                  <p className="text-xs font-semibold text-blue-700">Teacher Feedback: <span className="font-normal">{sub.feedback}</span></p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
