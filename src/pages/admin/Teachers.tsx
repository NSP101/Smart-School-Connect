import { useState } from 'react';
import { Plus, Search, Edit, Eye } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockTeachers } from '../../data/mockTeachers';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof mockTeachers[0] | null>(null);

  const filtered = teachers.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.employeeId.includes(search));

  return (
    <div className="space-y-6">
      <PageHeader title="Teacher Management" subtitle={`${filtered.length} faculty members`}
        actions={<button onClick={() => toast.info('Add Teacher form — coming in full version')} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> Add Teacher</button>} />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-5">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teachers..." className="bg-transparent text-sm outline-none flex-1" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Teacher</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Employee ID</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Subjects</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={t.name} size="sm" />
                      <div>
                        <p className="font-medium text-slate-700">{t.name}</p>
                        <p className="text-xs text-slate-400">{t.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-slate-500">{t.employeeId}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {t.subjects.map(s => <span key={s} className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded-full">{s}</span>)}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center"><StatusBadge status={t.status} /></td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => setSelected(t)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary"><Eye size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Teacher Profile">
          <div className="flex flex-col items-center gap-3 mb-5">
            <Avatar name={selected.name} size="xl" className="w-20 h-20 text-xl" />
            <h3 className="font-bold text-slate-800 text-lg">{selected.name}</h3>
            <StatusBadge status={selected.status} />
          </div>
          <div className="space-y-2">
            {[
              { l: 'Employee ID', v: selected.employeeId },
              { l: 'Qualification', v: selected.qualification },
              { l: 'Experience', v: selected.experience },
              { l: 'Phone', v: selected.phone },
              { l: 'Join Date', v: formatDate(selected.joinDate) },
              { l: 'Class Teacher', v: selected.isClassTeacher ? `Yes — ${selected.classTeacherOf}` : 'No' },
            ].map(({ l, v }) => (
              <div key={l} className="flex gap-2 py-2 border-b border-slate-50">
                <span className="text-sm text-slate-400 w-32 flex-shrink-0">{l}:</span>
                <span className="text-sm font-medium text-slate-700">{v}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}
