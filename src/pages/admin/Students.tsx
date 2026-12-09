import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { Student } from '../../types';
import { mockStudents } from '../../data/mockStudents';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminStudents() {
  const [students, setStudents] = useState(mockStudents);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof mockStudents[0] | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', class: '10', section: 'A', rollNumber: '', dateOfBirth: '', gender: 'Male', phone: '' });

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.includes(search) ||
    s.admissionNumber.toLowerCase().includes(search.toLowerCase())
  );

  const addStudent = () => {
    if (!form.name || !form.email) { toast.error('Name and email required'); return; }
    const newS: Student = { ...form, gender: form.gender as 'Male' | 'Female' | 'Other', id: `STU${Date.now()}`, admissionNumber: `ADM/2026/${Date.now()}`, academicYear: '2026-27', bloodGroup: 'O+', address: 'N/A', parentId: 'PAR001', status: 'Active' as const, joinDate: '2026-12-09' };
    setStudents(p => [newS, ...p]);
    setAddOpen(false);
    setForm({ name: '', email: '', class: '10', section: 'A', rollNumber: '', dateOfBirth: '', gender: 'Male', phone: '' });
    toast.success('Student added successfully!');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Student Management" subtitle={`${filtered.length} students enrolled`}
        actions={<button onClick={() => setAddOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600"><Plus size={15} /> Add Student</button>} />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-5">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, roll number, or admission number..."
            className="bg-transparent text-sm outline-none flex-1 text-slate-700" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Student</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Admission No.</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Class</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={s.name} size="sm" />
                      <div>
                        <p className="font-medium text-slate-700">{s.name}</p>
                        <p className="text-xs text-slate-400">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-500 text-xs">{s.admissionNumber}</td>
                  <td className="px-4 py-3 text-center text-slate-600">{s.class}-{s.section}</td>
                  <td className="px-4 py-3 text-center"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => setSelected(s)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary"><Eye size={15} /></button>
                      <button className="p-1.5 rounded-lg hover:bg-amber-50 text-slate-400 hover:text-amber-600"><Edit size={15} /></button>
                      <button onClick={() => { setStudents(p => p.filter(x => x.id !== s.id)); toast.success('Student removed'); }} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View modal */}
      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Student Profile" size="md">
          <div className="flex flex-col items-center gap-3 mb-5">
            <Avatar name={selected.name} size="xl" className="w-20 h-20 text-xl" />
            <h3 className="font-bold text-slate-800 text-lg">{selected.name}</h3>
            <StatusBadge status={selected.status} />
          </div>
          <div className="space-y-2">
            {[
              { l: 'Admission No.', v: selected.admissionNumber },
              { l: 'Class', v: `${selected.class}-${selected.section}` },
              { l: 'Roll No.', v: selected.rollNumber },
              { l: 'Date of Birth', v: formatDate(selected.dateOfBirth) },
              { l: 'Gender', v: selected.gender },
              { l: 'Phone', v: selected.phone },
              { l: 'Address', v: selected.address },
            ].map(({ l, v }) => (
              <div key={l} className="flex gap-2 py-2 border-b border-slate-50">
                <span className="text-sm text-slate-400 w-32 flex-shrink-0">{l}:</span>
                <span className="text-sm font-medium text-slate-700">{v}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {/* Add modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Student" size="lg"
        footer={<>
          <button onClick={() => setAddOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm">Cancel</button>
          <button onClick={addStudent} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-600">Add Student</button>
        </>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: 'name', label: 'Full Name *', type: 'text', placeholder: 'Enter full name' },
              { key: 'email', label: 'Email *', type: 'email', placeholder: 'Enter email' },
              { key: 'rollNumber', label: 'Roll Number', type: 'text', placeholder: 'Roll number' },
              { key: 'phone', label: 'Phone', type: 'text', placeholder: 'Phone number' },
              { key: 'dateOfBirth', label: 'Date of Birth', type: 'date', placeholder: '' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>
                <input type={type} value={(form as any)[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Class</label>
              <select value={form.class} onChange={e => setForm(p => ({ ...p, class: e.target.value }))} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
                <option>9</option><option>10</option>
              </select>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
