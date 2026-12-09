import { useState } from 'react';
import { Award, CheckCircle, XCircle, Eye, Send } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { mockRankCards } from '../../data/mockExams';
import { mockStudents } from '../../data/mockStudents';
import { formatDate } from '../../utils';
import { toast } from 'sonner';

export default function AdminRankCards() {
  const [cards, setCards] = useState(mockRankCards);
  const [selected, setSelected] = useState<typeof mockRankCards[0] | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectId, setRejectId] = useState('');

  const updateStatus = (id: string, status: typeof mockRankCards[0]['status']) => {
    setCards(p => p.map(c => c.id === id ? { ...c, status, publishedAt: status === 'Published' ? '2026-12-09' : c.publishedAt } : c));
    toast.success(`Report card ${status.toLowerCase()}!`);
  };

  const handleReject = () => {
    updateStatus(rejectId, 'Draft');
    setRejectOpen(false);
    setRejectReason('');
    toast.success('Report card sent back for revision');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Rank Card Approval" subtitle="Review and approve student report cards before publication" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { l: 'Total', v: cards.length, color: 'text-slate-700 bg-slate-50' },
          { l: 'Draft', v: cards.filter(c => c.status === 'Draft').length, color: 'text-amber-700 bg-amber-50' },
          { l: 'Approved', v: cards.filter(c => c.status === 'Approved').length, color: 'text-blue-700 bg-blue-50' },
          { l: 'Published', v: cards.filter(c => c.status === 'Published').length, color: 'text-green-700 bg-green-50' },
        ].map(s => (
          <div key={s.l} className={`${s.color} rounded-2xl p-4 border border-slate-100`}>
            <p className="text-xs opacity-70">{s.l}</p>
            <p className="text-2xl font-bold">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Examination</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Score</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cards.map(card => {
                const student = mockStudents.find(s => s.id === card.studentId);
                return (
                  <tr key={card.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={student?.name || 'S'} size="sm" />
                        <div>
                          <p className="font-medium text-slate-700">{student?.name}</p>
                          <p className="text-xs text-slate-400">Class {card.className}-{card.section}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{card.examinationName}</td>
                    <td className="px-4 py-3 text-center">
                      <div>
                        <p className="font-semibold text-slate-700">{card.overallPercentage.toFixed(1)}%</p>
                        <p className="text-xs text-slate-400">Rank #{card.classRank}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center"><StatusBadge status={card.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => setSelected(card)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary"><Eye size={15} /></button>
                        {card.status !== 'Published' && (
                          <>
                            <button onClick={() => updateStatus(card.id, 'Approved')} title="Approve" className="p-1.5 rounded-lg hover:bg-green-50 text-slate-400 hover:text-green-600"><CheckCircle size={15} /></button>
                            <button onClick={() => updateStatus(card.id, 'Published')} title="Publish" className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600"><Send size={15} /></button>
                            <button onClick={() => { setRejectId(card.id); setRejectOpen(true); }} title="Send back" className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500"><XCircle size={15} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Report Card Preview" size="xl">
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              {[
                { l: 'Student', v: mockStudents.find(s => s.id === selected.studentId)?.name },
                { l: 'Class', v: `${selected.className}-${selected.section}` },
                { l: 'Exam', v: selected.examinationName },
                { l: 'Overall %', v: `${selected.overallPercentage.toFixed(1)}%` },
                { l: 'Grade', v: selected.overallGrade },
                { l: 'Rank', v: `#${selected.classRank}` },
              ].map(({ l, v }) => (
                <div key={l} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">{l}</p>
                  <p className="font-semibold text-slate-700">{v}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-slate-50"><th className="text-left px-3 py-2 text-xs text-slate-500">Subject</th><th className="text-center px-3 py-2 text-xs text-slate-500">Marks</th><th className="text-center px-3 py-2 text-xs text-slate-500">Grade</th></tr></thead>
                <tbody>
                  {selected.subjectMarks.map(sm => (
                    <tr key={sm.subjectId} className="border-b border-slate-50">
                      <td className="px-3 py-2.5 text-slate-700">{sm.subjectName}</td>
                      <td className="px-3 py-2.5 text-center text-slate-600">{sm.marksObtained}/{sm.maxMarks}</td>
                      <td className="px-3 py-2.5 text-center font-bold text-primary">{sm.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <p className="text-xs font-bold text-blue-700 mb-1">Class Teacher Remarks</p>
              <p className="text-xs text-blue-700">{selected.classTeacherRemarks}</p>
            </div>
          </div>
        </Modal>
      )}

      <Modal open={rejectOpen} onClose={() => setRejectOpen(false)} title="Send Back for Revision" size="sm"
        footer={<>
          <button onClick={() => setRejectOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm">Cancel</button>
          <button onClick={handleReject} className="px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600">Send Back</button>
        </>}>
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-1.5">Reason for revision</label>
          <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} rows={3} placeholder="Enter reason..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary resize-none" />
        </div>
      </Modal>
    </div>
  );
}
