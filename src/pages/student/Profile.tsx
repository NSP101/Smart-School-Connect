import { User, Phone, MapPin, Calendar, Hash, GraduationCap, Users } from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import PageHeader from '../../components/common/PageHeader';
import { mockStudents } from '../../data/mockStudents';
import { mockParents } from '../../data/mockParents';
import { formatDate } from '../../utils';

const student = mockStudents[0];
const parent = mockParents.find(p => p.id === student.parentId);

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-400 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-700">{value}</p>
      </div>
    </div>
  );
}

export default function StudentProfile() {
  return (
    <div className="max-w-4xl">
      <PageHeader title="My Profile" subtitle="Your personal and academic information" />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Avatar name={student.name} size="xl" className="w-24 h-24 text-2xl" />
            <StatusBadge status={student.status} className="absolute -bottom-1 left-1/2 -translate-x-1/2" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">{student.name}</h2>
          <p className="text-sm text-slate-400 mb-4">{student.email}</p>
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between bg-primary-50 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-500">Class</span>
              <span className="text-sm font-bold text-primary">{student.class} – {student.section}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-500">Roll No.</span>
              <span className="text-sm font-bold text-slate-700">{student.rollNumber}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-500">Blood Group</span>
              <span className="text-sm font-bold text-slate-700">{student.bloodGroup}</span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2"><User size={16} className="text-primary" /> Personal Information</h3>
            <InfoRow icon={<Hash size={14} />} label="Admission Number" value={student.admissionNumber} />
            <InfoRow icon={<Calendar size={14} />} label="Date of Birth" value={formatDate(student.dateOfBirth)} />
            <InfoRow icon={<User size={14} />} label="Gender" value={student.gender} />
            <InfoRow icon={<Phone size={14} />} label="Phone" value={student.phone} />
            <InfoRow icon={<MapPin size={14} />} label="Address" value={student.address} />
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2"><GraduationCap size={16} className="text-accent-500" /> Academic Information</h3>
            <InfoRow icon={<GraduationCap size={14} />} label="Academic Year" value={student.academicYear} />
            <InfoRow icon={<Calendar size={14} />} label="Admission Date" value={formatDate(student.joinDate)} />
            <InfoRow icon={<Hash size={14} />} label="Student ID" value={student.id} />
          </div>

          {parent && (
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2"><Users size={16} className="text-secondary-500" /> Parent / Guardian</h3>
              <InfoRow icon={<User size={14} />} label="Parent Name" value={parent.name} />
              <InfoRow icon={<Phone size={14} />} label="Contact" value={parent.phone} />
              <InfoRow icon={<User size={14} />} label="Occupation" value={parent.occupation} />
              <InfoRow icon={<MapPin size={14} />} label="Email" value={parent.email} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
