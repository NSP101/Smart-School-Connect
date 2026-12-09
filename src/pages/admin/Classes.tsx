import { BookOpen, Users, User } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { mockClasses, mockSubjects } from '../../data/mockClasses';
import { mockTeachers } from '../../data/mockTeachers';

export default function AdminClasses() {
  return (
    <div className="space-y-6">
      <PageHeader title="Classes & Subjects" subtitle="Manage class sections, teachers, and subjects" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {mockClasses.map(cls => {
          const classTeacher = mockTeachers.find(t => t.id === cls.classTeacherId);
          return (
            <div key={cls.id} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center">
                  <BookOpen size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Class {cls.name} – {cls.section}</h3>
                  <p className="text-xs text-slate-400">{cls.room}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">Students</p>
                  <p className="text-xl font-bold text-slate-700 flex items-center gap-1"><Users size={14} className="text-primary" />{cls.studentCount}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-400">Subjects</p>
                  <p className="text-xl font-bold text-slate-700">{cls.subjects.length}</p>
                </div>
              </div>
              {classTeacher && (
                <div className="flex items-center gap-2 p-2.5 bg-blue-50 rounded-xl mb-3 border border-blue-100">
                  <User size={14} className="text-blue-600" />
                  <div>
                    <p className="text-xs font-semibold text-blue-700">Class Teacher</p>
                    <p className="text-xs text-blue-600">{classTeacher.name}</p>
                  </div>
                </div>
              )}
              <div className="flex flex-wrap gap-1">
                {cls.subjects.map(s => <span key={s} className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded-full">{s}</span>)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subjects table */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Subject Assignments (Class 10-A)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-l-xl">Subject</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Code</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 rounded-r-xl">Teacher</th>
              </tr>
            </thead>
            <tbody>
              {mockSubjects.map(sub => {
                const teacher = mockTeachers.find(t => t.id === sub.teacherId);
                return (
                  <tr key={sub.id} className="border-b border-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-700">{sub.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{sub.code}</td>
                    <td className="px-4 py-3 text-slate-600">{teacher?.name}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
