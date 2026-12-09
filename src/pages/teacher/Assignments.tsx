import { useState } from 'react';
import { Plus, BookOpen, Users } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import { mockAssignments } from '../../data/mockAnnouncements';
import { formatDate, getDaysUntil } from '../../utils';
import { toast } from 'sonner';

export default function TeacherAssignments() {
  const [assignments, setAssignments] = useState(mockAssignments.filter(a => a.teacherId === 'TCH001'));
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', subject: 'Mathematics', dueDate: '', maxMarks: 20 });

  const create = () => {
    if (!form.title || !form.dueDate) { toast.error('Fill required fields'); return; }
    const newAssignment = {
      id: `ASG${Date.now()}`,
      title: form.title,
      description: form.description,
      subjectId: form.subject,
      subjectName: form.subject,
      subject: form.subject,
      teacherId: 'TCH001',
      teacherName: 'Priya Sharma',
      classId: 'CLS001',
      assignedDate: '2026-12-09',
      dueDate: form.dueDate,
      maxMarks: form.maxMarks,
      status: 'Active' as const,
    };
    setAssignments(p => [newAssignment as any, ...p]);
    setModalOpen(false);
    setForm({ title: '', description: '', subject: 'Mathematics', dueDate: '', maxMarks: 20 });
    toast.success('Assignment created!');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Assignments" subtitle="Create and manage assignments for your students"
        actions={<button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> Create Assignment</button>} />

      <div className="space-y-4">
        {assignments.map(a => (
          <div key={a.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                <BookOpen size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h4 className="font-semibold text-slate-800">{a.title}</h4>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-sm text-slate-500 mb-2">{a.subjectName} · Max: {a.maxMarks} marks</p>
                <p className="text-sm text-slate-600 mb-2">{a.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                  <span>Assigned: {formatDate(a.assignedDate)}</span>
                  <span className={getDaysUntil(a.dueDate) <= 3 && a.status === 'Active' ? 'text-red-500 font-medium' : ''}>Due: {formatDate(a.dueDate)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Users size={12} /> <span>Class 10-A</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Assignment" size="lg"
        footer={<>
          <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm">Cancel</button>
          <button onClick={create} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600">Create</button>
        </>}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Title *</label>
            <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Assignment title"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Subject</label>
              <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
                <option>Mathematics</option><option>Science</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Due Date *</label>
              <input type="date" value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Description</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Max Marks</label>
            <input type="number" value={form.maxMarks} onChange={e => setForm(p => ({ ...p, maxMarks: Number(e.target.value) }))}
              className="w-32 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
