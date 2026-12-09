import { useState } from 'react';
import { Search, Eye, Plus } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockParents } from '../../data/mockParents';
import { mockStudents } from '../../data/mockStudents';
import { toast } from 'sonner';

export default function AdminParents() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof mockParents[0] | null>(null);
  const filtered = mockParents.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.email.includes(search));

  return (
    <div className="space-y-6">
      <PageHeader title="Parent Management" subtitle={`${filtered.length} registered parents`}
        actions={<button onClick={() => toast.info('Add Parent — coming soon')} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> Add Parent</button>} />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-5">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search parents..." className="bg-transparent text-sm outline-none flex-1" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Parent</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Occupation</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Children</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={p.name} size="sm" />
                      <div>
                        <p className="font-medium text-slate-700">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.occupation}</td>
                  <td className="px-4 py-3 text-center text-slate-600">{p.childrenIds.length}</td>
                  <td className="px-4 py-3 text-center"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => setSelected(p)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary"><Eye size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Parent Profile">
          <div className="flex flex-col items-center gap-3 mb-5">
            <Avatar name={selected.name} size="xl" className="w-20 h-20 text-xl" />
            <h3 className="font-bold text-slate-800 text-lg">{selected.name}</h3>
          </div>
          <div className="space-y-2 mb-4">
            {[
              { l: 'Email', v: selected.email },
              { l: 'Phone', v: selected.phone },
              { l: 'Occupation', v: selected.occupation },
              { l: 'Address', v: selected.address },
            ].map(({ l, v }) => (
              <div key={l} className="flex gap-2 py-2 border-b border-slate-50">
                <span className="text-sm text-slate-400 w-28 flex-shrink-0">{l}:</span>
                <span className="text-sm font-medium text-slate-700">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Linked Children</p>
          <div className="space-y-2">
            {selected.childrenIds.map(cid => {
              const child = mockStudents.find(s => s.id === cid);
              return child ? (
                <div key={cid} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl">
                  <Avatar name={child.name} size="xs" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">{child.name}</p>
                    <p className="text-xs text-slate-400">Class {child.class}-{child.section} · Roll {child.rollNumber}</p>
                  </div>
                </div>
              ) : null;
            })}
          </div>
        </Modal>
      )}
    </div>
  );
}
