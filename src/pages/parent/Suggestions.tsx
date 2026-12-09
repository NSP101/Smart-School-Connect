import { useState } from 'react';
import { Plus, MessageSquare, Clock, CheckCircle, ChevronDown } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockParentSuggestions } from '../../data/mockAnnouncements';
import { mockStudents } from '../../data/mockStudents';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

const children = mockStudents.filter(s => ['STU001', 'STU005'].includes(s.id));
const categories = ['Academic concern', 'Attendance concern', 'Teacher feedback', 'General suggestion', 'School facilities', 'Other'];

export default function ParentSuggestions() {
  const [subs, setSubs] = useState(mockParentSuggestions);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: 'STU001', category: '', subject: '', description: '', priority: 'Medium' });

  const submit = () => {
    if (!form.category || !form.description) { toast.error('Fill in all required fields'); return; }
    const newSug = {
      id: `SUG${Date.now()}`,
      parentId: 'PAR001',
      studentId: form.studentId,
      category: form.category,
      subject: form.subject,
      description: form.description,
      priority: form.priority as 'Low' | 'Medium' | 'High',
      status: 'Submitted' as const,
      submittedAt: '2026-12-09',
    };
    setSubs(prev => [newSug, ...prev]);
    setModalOpen(false);
    setForm({ studentId: 'STU001', category: '', subject: '', description: '', priority: 'Medium' });
    toast.success('Suggestion submitted successfully!');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Suggestions & Communication" subtitle="Submit concerns, suggestions, and requests to the school"
        actions={<button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors"><Plus size={15} /> New Suggestion</button>} />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', count: subs.length, color: 'text-slate-700', bg: 'bg-slate-50' },
          { label: 'Submitted', count: subs.filter(s => s.status === 'Submitted').length, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Under Review', count: subs.filter(s => s.status === 'Under Review').length, color: 'text-amber-700', bg: 'bg-amber-50' },
          { label: 'Resolved', count: subs.filter(s => s.status === 'Resolved' || s.status === 'Responded').length, color: 'text-green-700', bg: 'bg-green-50' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-4 border border-slate-100`}>
            <p className="text-xs text-slate-400">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {subs.map(s => {
          const child = children.find(c => c.id === s.studentId);
          return (
            <div key={s.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{s.category}</span>
                    <StatusBadge status={s.status} />
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.priority === 'High' ? 'bg-red-50 text-red-600' : s.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-600'}`}>{s.priority} Priority</span>
                  </div>
                  {child && <p className="text-xs text-slate-400">For: {child.name} · Class {child.class}-{child.section}</p>}
                </div>
                <p className="text-xs text-slate-400 flex items-center gap-1"><Clock size={11} /> {formatDate(s.submittedAt)}</p>
              </div>
              <p className="text-sm text-slate-700 mb-3">{s.description}</p>
              {s.response && (
                <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle size={13} className="text-green-600" />
                    <p className="text-xs font-semibold text-green-700">School Response · {s.respondedAt && formatDate(s.respondedAt)}</p>
                  </div>
                  <p className="text-xs text-green-700">{s.response}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Suggestion / Concern" size="lg"
        footer={<>
          <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600">Submit</button>
        </>}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Select Child *</label>
            <select value={form.studentId} onChange={e => setForm(p => ({ ...p, studentId: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              {children.map(c => <option key={c.id} value={c.id}>{c.name} – Class {c.class}-{c.section}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Category *</label>
            <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              <option value="">Select category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Subject (optional)</label>
            <input value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} placeholder="e.g. Mathematics"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Description *</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={4} placeholder="Describe your concern or suggestion in detail..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Priority</label>
            <div className="flex gap-2">
              {['Low', 'Medium', 'High'].map(p => (
                <button key={p} type="button" onClick={() => setForm(prev => ({ ...prev, priority: p }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${form.priority === p ? (p === 'High' ? 'bg-red-500 text-white' : p === 'Medium' ? 'bg-amber-500 text-white' : 'bg-green-500 text-white') : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
