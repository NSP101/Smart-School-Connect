import { useState } from 'react';
import { Plus, Edit, Send, Megaphone } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockAnnouncements } from '../../data/mockAnnouncements';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState(mockAnnouncements);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', category: 'General', priority: 'Medium', audience: 'all' });

  const create = () => {
    if (!form.title || !form.content) { toast.error('Fill required fields'); return; }
    setAnnouncements(p => [{
      id: `ANN${Date.now()}`, title: form.title, content: form.content,
      category: form.category as any, targetAudience: [form.audience as any],
      createdBy: 'admin', createdAt: '2026-12-09', publishedAt: '2026-12-09',
      priority: form.priority as any, status: 'Published' as const,
    }, ...p]);
    setAddOpen(false);
    setForm({ title: '', content: '', category: 'General', priority: 'Medium', audience: 'all' });
    toast.success('Announcement published!');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Announcements" subtitle="Create and manage school announcements"
        actions={<button onClick={() => setAddOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> New Announcement</button>} />

      <div className="space-y-4">
        {announcements.map(ann => (
          <div key={ann.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-slate-800">{ann.title}</h3>
                <StatusBadge status={ann.status} />
                <span className={`text-xs px-2 py-0.5 rounded-full ${ann.priority === 'High' ? 'bg-red-50 text-red-600' : ann.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-600'}`}>{ann.priority}</span>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{ann.category}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>To: {ann.targetAudience.join(', ')}</span>
                <span>·</span>
                <span>{formatDate(ann.publishedAt || ann.createdAt)}</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 line-clamp-2">{ann.content}</p>
          </div>
        ))}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="New Announcement" size="lg"
        footer={<>
          <button onClick={() => setAddOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm">Cancel</button>
          <button onClick={create} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center gap-1.5"><Send size={14} /> Publish</button>
        </>}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Title *</label>
            <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Announcement title"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Content *</label>
            <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} rows={4} placeholder="Announcement details..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { key: 'category', label: 'Category', options: ['General', 'Examination', 'Holiday', 'Event', 'Academic', 'Emergency'] },
              { key: 'priority', label: 'Priority', options: ['Low', 'Medium', 'High'] },
              { key: 'audience', label: 'Audience', options: ['all', 'student', 'parent', 'teacher'] },
            ].map(({ key, label, options }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>
                <select value={(form as any)[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary capitalize">
                  {options.map(o => <option key={o} value={o} className="capitalize">{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
