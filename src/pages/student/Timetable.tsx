import { Clock } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { mockTimetable } from '../../data/mockClasses';
import { subjectColors } from '../../utils';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function StudentTimetable() {
  const today = new Date('2026-12-09').toLocaleDateString('en-IN', { weekday: 'long' });

  return (
    <div className="space-y-6">
      <PageHeader title="Weekly Timetable" subtitle="Class 10-A | Academic Year 2026–27" />

      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5 space-y-5">
        {days.map(day => {
          const periods = mockTimetable.filter(t => t.classId === 'CLS001' && t.day === day).sort((a, b) => a.periodNumber - b.periodNumber);
          const isToday = day === today;
          return (
            <div key={day}>
              <div className={`flex items-center gap-2 mb-3 ${isToday ? 'text-primary' : 'text-slate-700'}`}>
                <h3 className={`font-semibold text-sm ${isToday ? 'text-primary' : ''}`}>{day}</h3>
                {isToday && <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">Today</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {periods.map(p => (
                  <div key={p.id}
                    className={`flex-1 min-w-[100px] rounded-xl p-3 border ${p.isBreak ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-100 shadow-sm'}`}
                    style={{ borderLeftWidth: p.isBreak ? undefined : '3px', borderLeftColor: p.isBreak ? undefined : subjectColors(p.subjectName) }}>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                      <Clock size={10} />
                      <span>{p.startTime} – {p.endTime}</span>
                    </div>
                    {p.isBreak ? (
                      <p className="text-xs font-semibold text-slate-400">{p.breakLabel}</p>
                    ) : (
                      <>
                        <p className="text-sm font-semibold text-slate-800 leading-tight">{p.subjectName}</p>
                        <p className="text-xs text-slate-400">{p.teacherName}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
