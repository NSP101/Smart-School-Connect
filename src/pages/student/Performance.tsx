import { TrendingUp, TrendingDown, Award, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, Legend } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import { mockRankCards } from '../../data/mockExams';
import { calculateGrade, getGradeColor, cn } from '../../utils';

const rcs = mockRankCards.filter(rc => rc.studentId === 'STU001');
const latest = rcs.find(rc => rc.examinationName === 'Mid Term Examination')!;

const trendData = [
  { exam: 'UT 1', Mathematics: 88, Science: 80, English: 72, Hindi: 68, Social: 76, Computer: 96 },
  { exam: 'Mid Term', Mathematics: 88, Science: 82, English: 75, Hindi: 70, Social: 78, Computer: 92 },
  { exam: 'UT 2', Mathematics: 92, Science: 84, English: 80, Hindi: 72, Social: 80, Computer: 100 },
];

const radarData = latest.subjectMarks.map(sm => ({
  subject: sm.subjectName.split(' ')[0],
  score: sm.percentage,
}));

const comparisonData = rcs.map(rc => ({
  exam: rc.examinationName.replace(' Examination', ''),
  percentage: rc.overallPercentage,
  rank: rc.classRank,
}));

const colors = ['#4F46E5', '#0D9488', '#7C3AED', '#D97706', '#DC2626', '#0EA5E9'];

export default function StudentPerformance() {
  const best = [...latest.subjectMarks].sort((a, b) => b.percentage - a.percentage)[0];
  const worst = [...latest.subjectMarks].sort((a, b) => a.percentage - b.percentage)[0];

  return (
    <div className="space-y-6">
      <PageHeader title="Academic Performance" subtitle="Track your marks, grades, and improvement across examinations" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall %" value={`${latest.overallPercentage.toFixed(1)}%`} subtitle="Mid Term" icon={<TrendingUp size={20} className="text-primary" />} iconBg="bg-primary-50" />
        <StatCard title="Overall Grade" value={latest.overallGrade} subtitle="Mid Term" icon={<Award size={20} className="text-warning" />} iconBg="bg-amber-50" />
        <StatCard title="Best Subject" value={best.subjectName.split(' ')[0]} subtitle={`${best.percentage}%`} icon={<TrendingUp size={20} className="text-green-600" />} iconBg="bg-green-50" />
        <StatCard title="Needs Focus" value={worst.subjectName.split(' ')[0]} subtitle={`${worst.percentage}%`} icon={<Target size={20} className="text-orange-500" />} iconBg="bg-orange-50" />
      </div>

      {/* Subject marks table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Subject-wise Marks — Mid Term</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 rounded-xl">
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-2.5 rounded-l-xl">Subject</th>
                <th className="text-center text-xs font-semibold text-slate-500 px-4 py-2.5">Max</th>
                <th className="text-center text-xs font-semibold text-slate-500 px-4 py-2.5">Obtained</th>
                <th className="text-center text-xs font-semibold text-slate-500 px-4 py-2.5">%</th>
                <th className="text-center text-xs font-semibold text-slate-500 px-4 py-2.5 rounded-r-xl">Grade</th>
              </tr>
            </thead>
            <tbody>
              {latest.subjectMarks.map(sm => (
                <tr key={sm.subjectId} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-sm font-medium text-slate-700">{sm.subjectName}</td>
                  <td className="px-4 py-3 text-sm text-center text-slate-500">{sm.maxMarks}</td>
                  <td className="px-4 py-3 text-sm text-center font-semibold text-slate-700">{sm.marksObtained}</td>
                  <td className="px-4 py-3 text-sm text-center">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                        <div className="bg-primary rounded-full h-1.5" style={{ width: `${sm.percentage}%` }} />
                      </div>
                      <span className="text-xs text-slate-500 w-10 text-right">{sm.percentage}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn('inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold', getGradeColor(sm.grade))}>
                      {sm.grade}
                    </span>
                  </td>
                </tr>
              ))}
              <tr className="bg-primary-50/50">
                <td className="px-4 py-3 text-sm font-bold text-slate-800">Total</td>
                <td className="px-4 py-3 text-sm text-center font-bold text-slate-700">{latest.maxTotalMarks}</td>
                <td className="px-4 py-3 text-sm text-center font-bold text-slate-700">{latest.totalMarks}</td>
                <td className="px-4 py-3 text-sm text-center font-bold text-primary">{latest.overallPercentage.toFixed(1)}%</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn('inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold', getGradeColor(latest.overallGrade))}>
                    {latest.overallGrade}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Trend */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="exam" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {['Mathematics', 'Science', 'Computer'].map((s, i) => (
                <Line key={s} type="monotone" dataKey={s} stroke={colors[i]} strokeWidth={2} dot={{ r: 4 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Subject Strength</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Radar dataKey="score" fill="#4F46E5" fillOpacity={0.2} stroke="#4F46E5" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Comparison */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Exam-wise Comparison</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={comparisonData} barSize={40}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="exam" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis domain={[70, 90]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
            <Bar dataKey="percentage" fill="#4F46E5" radius={[8, 8, 0, 0]} name="Overall %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
