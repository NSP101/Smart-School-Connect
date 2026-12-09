import { useState } from 'react';
import { User, Phone, MapPin, Calendar, Hash, GraduationCap } from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import PageHeader from '../../components/common/PageHeader';
import { mockStudents } from '../../data/mockStudents';
import { mockParents } from '../../data/mockParents';
import { formatDate } from '../../utils';

const parent = mockParents[0];
const children = mockStudents.filter(s => parent.childrenIds.includes(s.id));

export default function ParentChildProfile() {
  const [selectedId, setSelectedId] = useState(children[0].id);
  const child = children.find(c => c.id === selectedId) || children[0];

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader title="Child Profile" subtitle="View detailed profile information for your children" />

      {children.length > 1 && (
        <div className="flex gap-2">
          {children.map(c => (
            <button key={c.id} onClick={() => setSelectedId(c.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedId === c.id ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
              <Avatar name={c.name} size="xs" />
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Avatar name={child.name} size="xl" className="w-24 h-24 text-2xl" />
            <StatusBadge status={child.status} className="absolute -bottom-1 left-1/2 -translate-x-1/2" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">{child.name}</h2>
          <p className="text-sm text-slate-400 mb-4">{child.email}</p>
          <div className="w-full space-y-2">
            {[
              { l: 'Class', v: `${child.class} – ${child.section}` },
              { l: 'Roll No.', v: child.rollNumber },
              { l: 'Blood Group', v: child.bloodGroup },
              { l: 'Gender', v: child.gender },
            ].map(({ l, v }) => (
              <div key={l} className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
                <span className="text-xs text-slate-400">{l}</span>
                <span className="text-sm font-semibold text-slate-700">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2"><User size={16} className="text-primary" /> Personal Information</h3>
            {[
              { l: 'Admission Number', v: child.admissionNumber },
              { l: 'Date of Birth', v: formatDate(child.dateOfBirth) },
              { l: 'Phone', v: child.phone },
              { l: 'Address', v: child.address },
              { l: 'Academic Year', v: child.academicYear },
              { l: 'Admission Date', v: formatDate(child.joinDate) },
            ].map(({ l, v }) => (
              <div key={l} className="flex items-start gap-3 py-2.5 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-400 w-36 flex-shrink-0">{l}:</span>
                <span className="text-sm font-medium text-slate-700">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
