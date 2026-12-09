import { Users, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import { mockClasses } from '../../data/mockClasses';
import { mockTeachers } from '../../data/mockTeachers';

const teacher = mockTeachers[0];
const myClasses = mockClasses.filter(c => teacher.classes.includes(`${c.name}-${c.section}`));

export default function TeacherClasses() {
  return (
    <div className="space-y-6">
      <PageHeader title="My Classes" subtitle="Classes and sections assigned to you" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {myClasses.map(cls => (
          <div key={cls.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
                <BookOpen size={22} className="text-primary" />
              </div>
              {cls.classTeacherId === teacher.id && (
                <span className="text-xs bg-secondary-500/10 text-secondary-500 px-2.5 py-1 rounded-full font-medium">Class Teacher</span>
              )}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-1">Class {cls.name} – {cls.section}</h3>
            <p className="text-sm text-slate-400 mb-4">{cls.room}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-400">Students</p>
                <p className="text-lg font-bold text-slate-700 flex items-center gap-1"><Users size={14} className="text-primary" />{cls.studentCount}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-400">Subjects</p>
                <p className="text-lg font-bold text-slate-700">{cls.subjects.length}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 mb-4">
              {cls.subjects.map(s => (
                <span key={s} className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>
            <Link to="/teacher/students" className="flex items-center justify-center gap-1 text-sm text-primary font-medium hover:underline">
              View Students <ChevronRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
