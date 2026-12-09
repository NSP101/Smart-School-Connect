import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import { mockRankCards } from '../../data/mockExams';
import { getGradeColor, cn } from '../../utils';

const rcs = mockRankCards.filter(rc => rc.studentId === 'STU001');
const latest = rcs.find(rc => rc.examinationName === 'Mid Term Examination')!;

const trendData = [
  { exam: 'UT 1', overall: 80, rank: 4 },
  { exam: 'Mid Term', overall: 80.83, rank: 3 },
  { exam: 'UT 2', overall: 84.67, rank: 2 },
];

export default function ParentPerformance() {
  return (
    <div className="space-y-6">
      <PageHeader title="Academic Performance" subtitle="Detailed academic performance analysis for Arjun Kumar" />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Mid Term — Subject Marks</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={latest.subjectMarks.map(sm => ({ name: sm.subjectName.split(' ')[0], marks: sm.marksObtained, max: sm.maxMarks }))} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="marks" fill="#4F46E5" radius={[6, 6, 0, 0]} name="Marks" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Overall Performance Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="exam" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[75, 90]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Line type="monotone" dataKey="overall" stroke="#4F46E5" strokeWidth={2} dot={{ r: 5, fill: '#4F46E5' }} name="Overall %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Examination-wise Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Examination</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Total</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">%</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Grade</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Rank</th>
              </tr>
            </thead>
            <tbody>
              {rcs.map(rc => (
                <tr key={rc.id} className="border-b border-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-700">{rc.examinationName}</td>
                  <td className="px-4 py-3 text-center">{rc.totalMarks}/{rc.maxTotalMarks}</td>
                  <td className="px-4 py-3 text-center font-semibold text-primary">{rc.overallPercentage.toFixed(1)}%</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn('inline-flex items-center justify-center w-9 h-7 rounded-lg text-xs font-bold', getGradeColor(rc.overallGrade))}>
                      {rc.overallGrade}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center font-semibold text-slate-700">#{rc.classRank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
