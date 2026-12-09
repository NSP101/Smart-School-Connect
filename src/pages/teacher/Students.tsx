import { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockStudents } from '../../data/mockStudents';
import { formatDate } from '../../utils';

export default function TeacherStudents() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof mockStudents[0] | null>(null);

  const students = mockStudents.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.includes(search)
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Students" subtitle="View and manage your class students" />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-5">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or roll number..."
            className="bg-transparent text-sm outline-none flex-1 text-slate-700" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Student</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Roll No.</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Class</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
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
                  <td className="px-4 py-3 text-center text-slate-500">{s.rollNumber}</td>
                  <td className="px-4 py-3 text-center text-slate-600">{s.class}-{s.section}</td>
                  <td className="px-4 py-3 text-center"><StatusBadge status={s.status} /></td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => setSelected(s)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary transition-colors">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Student Details" size="md">
          <div className="flex flex-col items-center gap-3 mb-5">
            <Avatar name={selected.name} size="xl" className="w-20 h-20 text-xl" />
            <div className="text-center">
              <h3 className="font-bold text-slate-800 text-lg">{selected.name}</h3>
              <p className="text-sm text-slate-400">{selected.email}</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {[
              { l: 'Admission No.', v: selected.admissionNumber },
              { l: 'Roll Number', v: selected.rollNumber },
              { l: 'Class & Section', v: `${selected.class} – ${selected.section}` },
              { l: 'Date of Birth', v: formatDate(selected.dateOfBirth) },
              { l: 'Gender', v: selected.gender },
              { l: 'Blood Group', v: selected.bloodGroup },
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
    </div>
  );
}
