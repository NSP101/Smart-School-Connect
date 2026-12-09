import { useState } from 'react';
import { Save, Send, AlertTriangle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import { mockStudents } from '../../data/mockStudents';
import { mockExaminations } from '../../data/mockExams';
import { calculateGrade, getGradeColor, cn } from '../../utils';
import { toast } from 'sonner';

export default function TeacherMarks() {
  const [cls, setCls] = useState('10');
  const [section, setSection] = useState('A');
  const [subject, setSubject] = useState('Mathematics');
  const [examId, setExamId] = useState('EXM002');
  const [maxMarks, setMaxMarks] = useState(100);
  const [published, setPublished] = useState(false);

  const students = mockStudents.filter(s => s.class === cls && s.section === section);
  const exam = mockExaminations.find(e => e.id === examId);

  const initMarks = Object.fromEntries(students.map(s => [s.id, s.id === 'STU001' ? 88 : s.id === 'STU002' ? 91 : Math.floor(Math.random() * 30) + 60]));
  const [marks, setMarks] = useState<Record<string, number>>(initMarks);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateMark = (id: string, val: string) => {
    const num = Number(val);
    if (num < 0) { setErrors(p => ({ ...p, [id]: 'Cannot be negative' })); return; }
    if (num > maxMarks) { setErrors(p => ({ ...p, [id]: `Cannot exceed ${maxMarks}` })); return; }
    setErrors(p => { const n = { ...p }; delete n[id]; return n; });
    setMarks(p => ({ ...p, [id]: num }));
    setPublished(false);
  };

  const handleSave = () => {
    if (Object.keys(errors).length > 0) { toast.error('Fix errors before saving'); return; }
    toast.success('Marks saved as draft');
  };

  const handlePublish = () => {
    if (Object.keys(errors).length > 0) { toast.error('Fix errors before publishing'); return; }
    setPublished(true);
    toast.success('Marks published successfully!');
  };

  const avg = Object.values(marks).reduce((a, b) => a + b, 0) / Object.values(marks).length;

  return (
    <div className="space-y-6">
      <PageHeader title="Marks Entry" subtitle="Enter and publish examination marks for your subject" />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Class</label>
            <select value={cls} onChange={e => setCls(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              <option value="10">Class 10</option>
              <option value="9">Class 9</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Section</label>
            <select value={section} onChange={e => setSection(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              <option value="A">Section A</option>
              <option value="B">Section B</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Subject</label>
            <select value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              <option>Mathematics</option>
              <option>Science</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Examination</label>
            <select value={examId} onChange={e => setExamId(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary">
              {mockExaminations.filter(e => e.status !== 'Upcoming').map(e => (
                <option key={e.id} value={e.id}>{e.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Maximum Marks</label>
            <input type="number" value={maxMarks} onChange={e => setMaxMarks(Number(e.target.value))}
              className="w-28 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div className="flex-1" />
          <div className="text-right">
            <p className="text-xs text-slate-400">Class Average</p>
            <p className="text-2xl font-bold text-primary">{avg.toFixed(1)}</p>
          </div>
        </div>

        {published && (
          <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-xl flex items-center gap-2">
            <Send size={15} className="text-green-600" />
            <p className="text-sm text-green-700 font-medium">Marks published successfully. Students can now view their results.</p>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Student</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Roll No.</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Marks /{maxMarks}</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">%</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Grade</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const m = marks[s.id] ?? 0;
                const pct = Math.round((m / maxMarks) * 100);
                const grade = calculateGrade(pct);
                return (
                  <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} size="xs" />
                        <span className="font-medium text-slate-700">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-slate-500">{s.rollNumber}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <input type="number" value={m} min={0} max={maxMarks}
                          onChange={e => updateMark(s.id, e.target.value)}
                          className={cn('w-20 text-center px-2 py-1.5 rounded-lg border text-sm outline-none focus:border-primary', errors[s.id] ? 'border-red-400 bg-red-50' : 'border-slate-200')} />
                        {errors[s.id] && <span className="text-xs text-red-500">{errors[s.id]}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-slate-600">{pct}%</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn('inline-flex items-center justify-center w-9 h-7 rounded-lg text-xs font-bold', getGradeColor(grade))}>
                        {grade}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors">
            <Save size={14} /> Save Draft
          </button>
          <button onClick={handlePublish} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 text-sm font-medium transition-colors shadow-sm">
            <Send size={14} /> Publish Marks
          </button>
        </div>
      </div>
    </div>
  );
}
