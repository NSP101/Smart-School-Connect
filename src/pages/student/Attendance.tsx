import { CalendarDays, CheckCircle, XCircle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import { mockAttendance, mockMonthlyAttendance } from '../../data/mockAttendance';
import { formatDate, getAttendanceColor } from '../../utils';

const records = mockAttendance.filter(a => a.studentId === 'STU001');
const present = records.filter(r => r.status === 'Present').length;
const absent = records.filter(r => r.status === 'Absent').length;
const leave = records.filter(r => r.status === 'Leave').length;
const total = records.length;
const pct = Math.round((present / total) * 100);

// Build calendar for November 2026
const novRecords = records.filter(r => r.date.startsWith('2026-11'));
const calendarDays: { date: string; status: string | null }[] = [];
for (let d = 1; d <= 30; d++) {
  const dateStr = `2026-11-${d.toString().padStart(2, '0')}`;
  const rec = novRecords.find(r => r.date === dateStr);
  calendarDays.push({ date: dateStr, status: rec?.status || null });
}

export default function StudentAttendance() {
  return (
    <div className="space-y-6">
      <PageHeader title="Attendance" subtitle="Your attendance record for the academic year 2026–27" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance %" value={`${pct}%`} subtitle="Overall" icon={<CalendarDays size={20} className="text-primary" />} iconBg="bg-primary-50" />
        <StatCard title="Present Days" value={present} subtitle="of this year" icon={<CheckCircle size={20} className="text-green-600" />} iconBg="bg-green-50" />
        <StatCard title="Absent Days" value={absent} subtitle="of this year" icon={<XCircle size={20} className="text-red-500" />} iconBg="bg-red-50" />
        <StatCard title="Leave Days" value={leave} subtitle="of this year" icon={<Clock size={20} className="text-warning" />} iconBg="bg-amber-50" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">November 2026</h3>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
              <div key={d} className="text-center text-xs font-medium text-slate-400 py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {/* Nov 1 starts on Saturday (offset 5) */}
            {[...Array(5)].map((_, i) => <div key={`e${i}`} />)}
            {calendarDays.map(({ date, status }) => {
              const day = parseInt(date.split('-')[2]);
              const dow = new Date(date).getDay();
              const isSunday = dow === 0;
              return (
                <div key={date} title={status || (isSunday ? 'Sunday' : 'No record')}
                  className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all
                    ${isSunday ? 'bg-slate-50 text-slate-300' :
                      status === 'Present' ? 'bg-green-100 text-green-700' :
                      status === 'Absent' ? 'bg-red-100 text-red-700' :
                      status === 'Leave' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-50 text-slate-400'}`}>
                  {day}
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {[{ color: 'bg-green-100 text-green-700', label: 'Present' }, { color: 'bg-red-100 text-red-700', label: 'Absent' }, { color: 'bg-amber-100 text-amber-700', label: 'Leave' }, { color: 'bg-slate-50 text-slate-400', label: 'Holiday/No school' }].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className={`w-4 h-4 rounded ${l.color} text-xs flex items-center justify-center`}>•</div>
                <span className="text-xs text-slate-500">{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly bar chart */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Monthly Overview</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockMonthlyAttendance} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="present" name="Present" fill="#16A34A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" name="Absent" fill="#DC2626" radius={[4, 4, 0, 0]} />
              <Bar dataKey="leave" name="Leave" fill="#D97706" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attendance log */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Recent Attendance Log</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-2.5 rounded-l-xl">Date</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-2.5">Day</th>
                <th className="text-center text-xs font-semibold text-slate-500 px-4 py-2.5 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.slice(0, 15).map(r => (
                <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-sm text-slate-700">{formatDate(r.date)}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{new Date(r.date).toLocaleDateString('en-IN', { weekday: 'long' })}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                      ${r.status === 'Present' ? 'bg-green-50 text-green-700' : r.status === 'Absent' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
