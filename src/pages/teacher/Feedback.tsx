import { useState } from 'react';
import { Plus, MessageSquare, Edit } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import { mockFeedback } from '../../data/mockFeedback';
import { mockStudents } from '../../data/mockStudents';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

const templates = [
  'Demonstrates strong mathematical understanding.',
  'Needs additional practice in this subject.',
  'Should improve reading comprehension.',
  'Participates actively in classroom discussions.',
  'Needs improvement in assignment completion.',
  'Shows consistent academic progress.',
  'Should develop better time management.',
];

export default function TeacherFeedbackPage() {
  const [fbList, setFbList] = useState(mockFeedback.filter(f => f.teacherId === 'TCH001'));
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: 'STU001', subject: 'Mathematics', strengths: '', improvements: '', behaviour: '', participation: '', assignmentPerformance: '', suggestions: '', overallRemarks: '' });

  const applyTemplate = (tpl: string) => {
    setForm(p => ({ ...p, overallRemarks: p.overallRemarks ? p.overallRemarks + ' ' + tpl : tpl }));
  };

  const handleSubmit = (status: 'Draft' | 'Published') => {
    if (!form.overallRemarks) { toast.error('Overall remarks required'); return; }
    const student = mockStudents.find(s => s.id === form.studentId);
    const newFb = {
      id: `FB${Date.now()}`,
      studentId: form.studentId,
      teacherId: 'TCH001',
      teacherName: 'Priya Sharma',
      subjectId: form.subject,
      subjectName: form.subject,
      date: '2026-12-09',
      strengths: form.strengths,
      improvements: form.improvements,
      behaviour: form.behaviour,
      participation: form.participation,
      assignmentPerformance: form.assignmentPerformance,
      suggestions: form.suggestions,
      overallRemarks: form.overallRemarks,
      status,
    };
    setFbList(p => [newFb, ...p]);
    setModalOpen(false);
    setForm({ studentId: 'STU001', subject: 'Mathematics', strengths: '', improvements: '', behaviour: '', participation: '', assignmentPerformance: '', suggestions: '', overallRemarks: '' });
    toast.success(status === 'Published' ? 'Feedback published!' : 'Feedback saved as draft');
  };

  const students = mockStudents.filter(s => s.class === '10' && s.section === 'A');

  return (
    <div className="space-y-6">
      <PageHeader title="Student Feedback" subtitle="Provide detailed feedback for individual students"
        actions={<button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors"><Plus size={15} /> New Feedback</button>} />

      <div className="space-y-4">
        {fbList.map(fb => {
          const student = students.find(s => s.id === fb.studentId);
          return (
            <div key={fb.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={student?.name || 'S'} size="sm" />
                  <div>
                    <p className="font-semibold text-slate-800">{student?.name}</p>
                    <p className="text-xs text-slate-400">{fb.subjectName} · {formatDate(fb.date)}</p>
                  </div>
                </div>
                <StatusBadge status={fb.status} />
              </div>
              <p className="text-sm text-slate-600 mt-3 italic">"{fb.overallRemarks}"</p>
              {fb.strengths && <p className="text-xs text-slate-400 mt-1">Strengths: {fb.strengths.slice(0, 80)}...</p>}
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Student Feedback" size="xl"
        footer={<>
          <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm hover:bg-slate-50">Cancel</button>
          <button onClick={() => handleSubmit('Draft')} className="px-4 py-2 rounded-xl border border-primary text-primary text-sm font-medium hover:bg-primary-50">Save Draft</button>
          <button onClick={() => handleSubmit('Published')} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600">Publish</button>
        </>}>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Student *</label>
              <select value={form.studentId} onChange={e => setForm(p => ({ ...p, studentId: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Subject *</label>
              <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
                <option>Mathematics</option>
                <option>Science</option>
              </select>
            </div>
          </div>

          {/* Quick templates */}
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Quick Templates (click to add to remarks)</p>
            <div className="flex flex-wrap gap-2">
              {templates.map(t => (
                <button key={t} onClick={() => applyTemplate(t)} type="button"
                  className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1.5 rounded-lg hover:bg-primary-50 hover:text-primary transition-colors">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {[
            { key: 'strengths', label: 'Academic Strengths' },
            { key: 'improvements', label: 'Areas for Improvement' },
            { key: 'behaviour', label: 'Classroom Behaviour' },
            { key: 'participation', label: 'Participation' },
            { key: 'assignmentPerformance', label: 'Assignment Performance' },
            { key: 'suggestions', label: 'Improvement Suggestions' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>
              <textarea value={(form as any)[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} rows={2} placeholder={`Enter ${label.toLowerCase()}...`}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
            </div>
          ))}

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Overall Remarks *</label>
            <textarea value={form.overallRemarks} onChange={e => setForm(p => ({ ...p, overallRemarks: e.target.value }))} rows={3} placeholder="Overall remarks about the student..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
