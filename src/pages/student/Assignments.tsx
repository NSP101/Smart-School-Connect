import { useState } from 'react';
import { BookOpen, Clock, CheckCircle, Upload } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { mockAssignments, mockSubmissions } from '../../data/mockAnnouncements';
import { formatDate, getDaysUntil } from '../../utils';
import { toast } from 'sonner';

export default function StudentAssignments() {
  const [subs, setSubs] = useState<{ id: string; assignmentId: string; studentId: string; submittedAt?: string; status: string; marksObtained?: number; feedback?: string }[]>(mockSubmissions);

  const submit = (assignmentId: string) => {
    setSubs(prev => prev.map(s => s.assignmentId === assignmentId ? { ...s, status: 'Submitted', submittedAt: '2026-12-09' } : s));
    toast.success('Assignment submitted successfully!');
  };

  const getSubStatus = (aId: string) => subs.find(s => s.assignmentId === aId);

  const active = mockAssignments.filter(a => a.status === 'Active');
  const closed = mockAssignments.filter(a => a.status === 'Closed');

  return (
    <div className="space-y-6">
      <PageHeader title="Assignments" subtitle="View and submit your assignments" />

      <div className="grid gap-4">
        <h3 className="font-semibold text-slate-700 text-sm">Active Assignments ({active.length})</h3>
        {active.map(a => {
          const sub = getSubStatus(a.id);
          const days = getDaysUntil(a.dueDate);
          const isSubmitted = sub?.status === 'Submitted' || sub?.status === 'Graded';
          return (
            <div key={a.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <BookOpen size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-semibold text-slate-800">{a.title}</h4>
                    <StatusBadge status={sub?.status || 'Pending'} />
                  </div>
                  <p className="text-sm text-slate-500 mb-1">{a.subjectName} · {a.teacherName}</p>
                  <p className="text-sm text-slate-600 mb-3">{a.description}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock size={12} /> Assigned: {formatDate(a.assignedDate)}</span>
                    <span className={`flex items-center gap-1 font-medium ${days <= 3 ? 'text-red-500' : 'text-amber-600'}`}>
                      <Clock size={12} /> Due: {formatDate(a.dueDate)} ({days}d left)
                    </span>
                    {a.maxMarks && <span>Max Marks: {a.maxMarks}</span>}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  {isSubmitted ? (
                    <span className="flex items-center gap-1.5 text-sm text-green-600 font-medium bg-green-50 px-3 py-1.5 rounded-xl">
                      <CheckCircle size={15} /> Submitted
                    </span>
                  ) : (
                    <button onClick={() => submit(a.id)}
                      className="flex items-center gap-1.5 text-sm text-white font-medium bg-primary px-3 py-1.5 rounded-xl hover:bg-primary-600 transition-colors">
                      <Upload size={14} /> Submit
                    </button>
                  )}
                </div>
              </div>
              {sub?.feedback && (
                <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-xs font-semibold text-green-700 mb-0.5">Teacher Feedback</p>
                  <p className="text-xs text-green-700">{sub.feedback}</p>
                  {sub.marksObtained && <p className="text-xs font-bold text-green-700 mt-1">Marks: {sub.marksObtained}/{a.maxMarks}</p>}
                </div>
              )}
            </div>
          );
        })}

        <h3 className="font-semibold text-slate-700 text-sm mt-2">Past Assignments ({closed.length})</h3>
        {closed.map(a => {
          const sub = getSubStatus(a.id);
          return (
            <div key={a.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5 opacity-75">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <BookOpen size={20} className="text-slate-400" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-semibold text-slate-700">{a.title}</h4>
                    <StatusBadge status={sub?.status || 'Submitted'} />
                  </div>
                  <p className="text-sm text-slate-500">{a.subjectName} · Due: {formatDate(a.dueDate)}</p>
                  {sub?.feedback && <p className="text-xs text-slate-500 mt-2 italic">"{sub.feedback}"</p>}
                </div>
                {sub?.marksObtained && <div className="text-right"><p className="text-lg font-bold text-primary">{sub.marksObtained}/{a.maxMarks}</p><p className="text-xs text-slate-400">Marks</p></div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
