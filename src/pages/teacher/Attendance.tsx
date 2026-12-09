import { useState } from 'react';
import { CheckCircle, XCircle, Clock, Save, Users } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { mockStudents } from '../../data/mockStudents';
import Avatar from '../../components/common/Avatar';
import { toast } from 'sonner';

type AttStatus = 'Present' | 'Absent' | 'Leave';

export default function TeacherAttendance() {
  const [cls, setCls] = useState('10');
  const [section, setSection] = useState('A');
  const [date, setDate] = useState('2026-12-09');
  const [saved, setSaved] = useState(false);

  const students = mockStudents.filter(s => s.class === cls && s.section === section);
  const [attendance, setAttendance] = useState<Record<string, AttStatus>>(
    Object.fromEntries(students.map(s => [s.id, 'Present' as AttStatus]))
  );

  const mark = (id: string, status: AttStatus) => {
    setAttendance(p => ({ ...p, [id]: status }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    toast.success(`Attendance saved for Class ${cls}-${section} on ${date}`);
  };

  const present = Object.values(attendance).filter(v => v === 'Present').length;
  const absent = Object.values(attendance).filter(v => v === 'Absent').length;
  const leave = Object.values(attendance).filter(v => v === 'Leave').length;

  const markAll = (status: AttStatus) => {
    setAttendance(Object.fromEntries(students.map(s => [s.id, status])));
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Attendance Management" subtitle="Mark daily attendance for your class" />

      {/* Controls */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Class</label>
            <select value={cls} onChange={e => setCls(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              {['9', '10'].map(c => <option key={c} value={c}>Class {c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Section</label>
            <select value={section} onChange={e => setSection(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              {['A', 'B'].map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { l: 'Present', v: present, color: 'bg-green-50 text-green-700' },
            { l: 'Absent', v: absent, color: 'bg-red-50 text-red-700' },
            { l: 'Leave', v: leave, color: 'bg-amber-50 text-amber-700' },
          ].map(s => (
            <div key={s.l} className={`${s.color} rounded-xl p-3 text-center`}>
              <p className="text-xs opacity-70">{s.l}</p>
              <p className="text-xl font-bold">{s.v}</p>
            </div>
          ))}
        </div>

        {/* Mark All */}
        <div className="flex gap-2 mb-4">
          <span className="text-sm text-slate-500 font-medium mr-1">Mark All:</span>
          {(['Present', 'Absent', 'Leave'] as AttStatus[]).map(s => (
            <button key={s} onClick={() => markAll(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${s === 'Present' ? 'bg-green-100 text-green-700 hover:bg-green-200' : s === 'Absent' ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'}`}>
              {s}
            </button>
          ))}
        </div>

        {/* Student list */}
        <div className="space-y-2">
          {students.map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl hover:bg-slate-50/50 transition-colors">
              <Avatar name={s.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700">{s.name}</p>
                <p className="text-xs text-slate-400">Roll: {s.rollNumber}</p>
              </div>
              <div className="flex gap-1">
                {(['Present', 'Absent', 'Leave'] as AttStatus[]).map(status => (
                  <button key={status} onClick={() => mark(s.id, status)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${attendance[s.id] === status
                      ? (status === 'Present' ? 'bg-green-500 text-white' : status === 'Absent' ? 'bg-red-500 text-white' : 'bg-amber-500 text-white')
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                    {status === 'Present' ? 'P' : status === 'Absent' ? 'A' : 'L'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-4">
          <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors shadow-sm">
            <Save size={15} /> {saved ? 'Saved ✓' : 'Save Attendance'}
          </button>
        </div>
      </div>
    </div>
  );
}
