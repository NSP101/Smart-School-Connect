import { useState } from 'react';
import { Megaphone, Bell, Calendar, BookOpen, AlertTriangle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { mockAnnouncements } from '../../data/mockAnnouncements';
import { formatDate } from '../../utils';

const categoryIcons: Record<string, React.ReactNode> = {
  'Examination': <BookOpen size={16} />,
  'Holiday': <Calendar size={16} />,
  'Event': <Bell size={16} />,
  'Academic': <BookOpen size={16} />,
  'General': <Megaphone size={16} />,
  'Emergency': <AlertTriangle size={16} />,
};

const categoryColors: Record<string, string> = {
  'Examination': 'bg-blue-50 text-blue-600',
  'Holiday': 'bg-green-50 text-green-600',
  'Event': 'bg-purple-50 text-purple-600',
  'Academic': 'bg-primary-50 text-primary',
  'General': 'bg-slate-100 text-slate-600',
  'Emergency': 'bg-red-50 text-red-600',
};

export default function StudentAnnouncements() {
  const [filter, setFilter] = useState('all');
  const visible = mockAnnouncements.filter(a =>
    a.status === 'Published' &&
    (a.targetAudience.includes('all') || a.targetAudience.includes('student')) &&
    (filter === 'all' || a.category === filter)
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Announcements" subtitle="School notices, events, and important updates" />

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['all', 'General', 'Examination', 'Holiday', 'Event', 'Academic'].map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors capitalize ${filter === cat ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/40'}`}>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map(ann => (
          <div key={ann.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${categoryColors[ann.category]}`}>
                {categoryIcons[ann.category]}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-800">{ann.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ann.priority === 'High' ? 'bg-red-50 text-red-600' : ann.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-700'}`}>
                    {ann.priority}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{ann.category}</span>
                </div>
                <p className="text-sm text-slate-600 mb-2">{ann.content}</p>
                <p className="text-xs text-slate-400">{formatDate(ann.publishedAt || ann.createdAt)}</p>
              </div>
            </div>
          </div>
        ))}
        {visible.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-card border border-slate-100">
            <Megaphone size={32} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No announcements in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
