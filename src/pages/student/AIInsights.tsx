import { Lightbulb, TrendingUp, TrendingDown, Target, Calendar, AlertCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';

const insights = [
  { type: 'performance', icon: <TrendingUp size={18} />, color: 'bg-green-50 text-green-600 border-green-100', title: 'Mathematics Improvement', text: 'Arjun has demonstrated consistent improvement in Mathematics, scoring 92% in Unit Test 2 compared to 88% in Unit Test 1. This upward trend suggests strong concept retention.', subject: 'Mathematics' },
  { type: 'recommendation', icon: <Target size={18} />, color: 'bg-blue-50 text-blue-600 border-blue-100', title: 'English Grammar Focus', text: 'English performance shows room for improvement, particularly in grammar. Scores have improved from 72% to 80%, but focused practice on tense usage and sentence structure is recommended.', subject: 'English' },
  { type: 'performance', icon: <TrendingUp size={18} />, color: 'bg-primary-50 text-primary border-primary-100', title: 'Outstanding Computer Science', text: 'Arjun consistently scores the highest in Computer Science, achieving 100% in Unit Test 2. This subject represents a clear academic strength and potential career direction.', subject: 'Computer Science' },
  { type: 'recommendation', icon: <TrendingDown size={18} />, color: 'bg-amber-50 text-amber-700 border-amber-100', title: 'Hindi Needs Attention', text: 'Hindi has the lowest percentage at 72%. Increasing reading of Hindi literature and practising essay writing would help bridge this gap.', subject: 'Hindi' },
  { type: 'attendance', icon: <Calendar size={18} />, color: 'bg-green-50 text-green-600 border-green-100', title: 'Improving Attendance', text: 'Attendance has improved from 90% in June to 94% in October. Maintaining this trend is important for the upcoming Final Examinations.', subject: undefined },
  { type: 'recommendation', icon: <Lightbulb size={18} />, color: 'bg-purple-50 text-purple-600 border-purple-100', title: 'Assignment Completion', text: 'Consistent assignment submission has contributed positively to academic performance. Submitting pending assignments before the deadline will further improve scores.', subject: undefined },
  { type: 'performance', icon: <TrendingUp size={18} />, color: 'bg-green-50 text-green-600 border-green-100', title: 'Overall Academic Trend', text: 'Overall academic performance has improved from 80% (Unit Test 1) to 84.67% (Unit Test 2). Maintaining this trajectory through the Final Examination could place Arjun in the top 2 of the class.', subject: undefined },
];

export default function StudentAIInsights() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Academic Insights" subtitle="Personalized analysis of your academic performance" />

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertCircle size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Disclaimer</p>
          <p className="text-xs text-amber-700 mt-0.5">These insights are illustrative and generated from academic data for informational purposes only. They do not constitute official grades, rankings, or disciplinary decisions. Please consult your teachers for official academic guidance.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <div key={i} className={`bg-white rounded-2xl shadow-card border p-5 ${insight.color.includes('border') ? '' : 'border-slate-100'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${insight.color}`}>
                {insight.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{insight.title}</p>
                {insight.subject && <p className="text-xs text-slate-400">{insight.subject}</p>}
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
