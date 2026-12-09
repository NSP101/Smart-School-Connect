import { useState } from 'react';
import { Plus, FileText } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockExaminations } from '../../data/mockExams';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminExaminations() {
  const [exams, setExams] = useState(mockExaminations);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'Unit Test', startDate: '', endDate: '', maxMarks: 100 });

  const addExam = () => {
    if (!form.name || !form.startDate) { toast.error('Fill required fields'); return; }
    setExams(p => [{ ...form, id: `EXM${Date.now()}`, classId: 'CLS001', academicYear: '2026-27', status: 'Upcoming' as const, type: form.type as any }, ...p]);
    setAddOpen(false);
    toast.success('Examination created!');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Examination Management" subtitle="Create and manage school examinations"
        actions={<button onClick={() => setAddOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> Create Exam</button>} />

      <div className="grid md:grid-cols-2 gap-5">
        {exams.map(exam => (
          <div key={exam.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{exam.name}</h3>
                  <p className="text-xs text-slate-400">{exam.type}</p>
                </div>
              </div>
              <StatusBadge status={exam.status} />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { l: 'Start Date', v: formatDate(exam.startDate) },
                { l: 'End Date', v: formatDate(exam.endDate) },
                { l: 'Max Marks', v: exam.maxMarks },
                { l: 'Academic Year', v: exam.academicYear },
              ].map(({ l, v }) => (
                <div key={l} className="bg-slate-50 rounded-xl p-2.5">
                  <p className="text-xs text-slate-400">{l}</p>
                  <p className="text-sm font-semibold text-slate-700">{v}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Create Examination" size="md"
        footer={<>
          <button onClick={() => setAddOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm">Cancel</button>
          <button onClick={addExam} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600">Create</button>
        </>}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Examination Name *</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Annual Examination 2027"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Type</label>
            <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              <option>Unit Test</option><option>Mid Term</option><option>Final</option><option>Annual</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Start Date *</label>
              <input type="date" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">End Date</label>
              <input type="date" value={form.endDate} onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Maximum Marks</label>
            <input type="number" value={form.maxMarks} onChange={e => setForm(p => ({ ...p, maxMarks: Number(e.target.value) }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
