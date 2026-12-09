import { useState } from 'react';
import { MessageSquare, CheckCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Avatar from '../../components/common/Avatar';
import { mockParentSuggestions } from '../../data/mockAnnouncements';
import { mockParents } from '../../data/mockParents';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminFeedbackManagement() {
  const [suggestions, setSuggestions] = useState(mockParentSuggestions);
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = suggestions.filter(s => filterStatus === 'all' || s.status === filterStatus);

  const updateStatus = (id: string, status: typeof suggestions[0]['status']) => {
    setSuggestions(p => p.map(s => s.id === id ? { ...s, status, response: status === 'Responded' || status === 'Resolved' ? 'Thank you for your feedback. We have noted your concern and will address it promptly.' : s.response, respondedAt: '2026-12-09' } : s));
    toast.success(`Status updated to ${status}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Feedback Management" subtitle="Review and respond to parent suggestions and concerns" />

      <div className="flex flex-wrap gap-2">
        {['all', 'Submitted', 'Under Review', 'Responded', 'Resolved'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${filterStatus === s ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
            {s === 'all' ? 'All' : s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(sug => {
          const parent = mockParents.find(p => p.id === sug.parentId);
          return (
            <div key={sug.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <Avatar name={parent?.name || 'P'} size="sm" />
                  <div>
                    <p className="font-semibold text-slate-800">{parent?.name}</p>
                    <p className="text-xs text-slate-400">{formatDate(sug.submittedAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{sug.category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sug.priority === 'High' ? 'bg-red-50 text-red-600' : sug.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-600'}`}>{sug.priority}</span>
                  <StatusBadge status={sug.status} />
                </div>
              </div>
              <p className="text-sm text-slate-700 mb-3">{sug.description}</p>
              {sug.response && (
                <div className="p-3 bg-green-50 rounded-xl mb-3 border border-green-100">
                  <p className="text-xs font-semibold text-green-700 mb-1">Admin Response:</p>
                  <p className="text-xs text-green-700">{sug.response}</p>
                </div>
              )}
              {sug.status !== 'Resolved' && (
                <div className="flex gap-2">
                  {sug.status === 'Submitted' && (
                    <button onClick={() => updateStatus(sug.id, 'Under Review')} className="text-xs px-3 py-1.5 bg-amber-50 text-amber-700 rounded-xl hover:bg-amber-100 font-medium">Mark Under Review</button>
                  )}
                  {(sug.status === 'Under Review' || sug.status === 'Submitted') && (
                    <button onClick={() => updateStatus(sug.id, 'Responded')} className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 font-medium flex items-center gap-1"><MessageSquare size={12} /> Send Response</button>
                  )}
                  {sug.status === 'Responded' && (
                    <button onClick={() => updateStatus(sug.id, 'Resolved')} className="text-xs px-3 py-1.5 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 font-medium flex items-center gap-1"><CheckCircle size={12} /> Mark Resolved</button>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-card border border-slate-100">
            <MessageSquare size={32} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No feedback in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
