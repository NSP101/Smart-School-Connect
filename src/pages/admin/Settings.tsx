import { useState } from 'react';
import { Save, GraduationCap, Bell, Shield, User } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [school, setSchool] = useState({ name: 'Green Valley International School', address: '1, School Road, Green Valley, Bangalore - 560001', phone: '080-12345678', email: 'info@gvis.edu', principalName: 'Dr. R. Krishnamurthy', academicYear: '2026-27', board: 'CBSE' });
  const [grading, setGrading] = useState([
    { range: '91-100', grade: 'A+', remark: 'Outstanding' },
    { range: '81-90', grade: 'A', remark: 'Excellent' },
    { range: '71-80', grade: 'B+', remark: 'Very Good' },
    { range: '61-70', grade: 'B', remark: 'Good' },
    { range: '51-60', grade: 'C', remark: 'Average' },
    { range: '41-50', grade: 'D', remark: 'Below Average' },
    { range: '0-40', grade: 'F', remark: 'Fail' },
  ]);

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="School Settings" subtitle="Configure school profile and system preferences" />

      {/* School Profile */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center"><GraduationCap size={16} className="text-primary" /></div>
          <h3 className="font-semibold text-slate-800">School Profile</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { key: 'name', label: 'School Name' },
            { key: 'email', label: 'Email' },
            { key: 'phone', label: 'Phone' },
            { key: 'principalName', label: 'Principal Name' },
            { key: 'academicYear', label: 'Academic Year' },
            { key: 'board', label: 'Board' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>
              <input value={(school as any)[key]} onChange={e => setSchool(p => ({ ...p, [key]: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Address</label>
            <textarea value={school.address} onChange={e => setSchool(p => ({ ...p, address: e.target.value }))} rows={2}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
          </div>
        </div>
        <button onClick={() => toast.success('School profile saved!')} className="mt-4 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600">
          <Save size={14} /> Save Profile
        </button>
      </div>

      {/* Grading System */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center"><Shield size={16} className="text-green-600" /></div>
          <h3 className="font-semibold text-slate-800">Grading System</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 rounded-l-xl">Percentage Range</th>
                <th className="text-center px-4 py-2.5 text-xs font-semibold text-slate-500">Grade</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 rounded-r-xl">Remark</th>
              </tr>
            </thead>
            <tbody>
              {grading.map((g, i) => (
                <tr key={i} className="border-b border-slate-50">
                  <td className="px-4 py-2.5 font-medium text-slate-700">{g.range}%</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className="inline-flex items-center justify-center w-10 h-7 rounded-lg text-xs font-bold bg-primary-50 text-primary">{g.grade}</span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{g.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center"><Bell size={16} className="text-amber-600" /></div>
          <h3 className="font-semibold text-slate-800">Notification Preferences</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Notify parents when results are published', defaultChecked: true },
            { label: 'Send attendance alerts for absent students', defaultChecked: true },
            { label: 'Email notifications for new suggestions', defaultChecked: false },
            { label: 'SMS notifications for important announcements', defaultChecked: true },
          ].map(pref => (
            <label key={pref.label} className="flex items-center gap-3 cursor-pointer p-3 hover:bg-slate-50 rounded-xl">
              <input type="checkbox" defaultChecked={pref.defaultChecked} className="w-4 h-4 accent-primary" />
              <span className="text-sm text-slate-700">{pref.label}</span>
            </label>
          ))}
        </div>
        <button onClick={() => toast.success('Preferences saved!')} className="mt-4 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600">
          <Save size={14} /> Save Preferences
        </button>
      </div>
    </div>
  );
}
