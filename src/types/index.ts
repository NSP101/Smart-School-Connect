export type UserRole = 'student' | 'parent' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  admissionNumber: string;
  rollNumber: string;
  class: string;
  section: string;
  academicYear: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  phone: string;
  address: string;
  parentId: string;
  avatar?: string;
  status: 'Active' | 'Inactive' | 'Transferred';
  joinDate: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  classes: string[];
  avatar?: string;
  employeeId: string;
  qualification: string;
  experience: string;
  joinDate: string;
  status: 'Active' | 'Inactive';
  isClassTeacher?: boolean;
  classTeacherOf?: string;
}

export interface Parent {
  id: string;
  name: string;
  email: string;
  phone: string;
  occupation: string;
  childrenIds: string[];
  avatar?: string;
  address: string;
  status: 'Active' | 'Inactive';
}

export interface ClassInfo {
  id: string;
  name: string;
  section: string;
  classTeacherId: string;
  subjects: string[];
  studentCount: number;
  room: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  classId: string;
}

export interface Examination {
  id: string;
  name: string;
  type: 'Unit Test' | 'Mid Term' | 'Final' | 'Annual';
  startDate: string;
  endDate: string;
  classId: string;
  academicYear: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Published';
  maxMarks: number;
}

export interface SubjectMark {
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  maxMarks: number;
  marksObtained: number;
  percentage: number;
  grade: string;
  teacherRemarks: string;
}

export interface RankCard {
  id: string;
  studentId: string;
  examinationId: string;
  examinationName: string;
  academicYear: string;
  classId: string;
  className: string;
  section: string;
  subjectMarks: SubjectMark[];
  totalMarks: number;
  maxTotalMarks: number;
  overallPercentage: number;
  overallGrade: string;
  classRank: number;
  attendancePercentage: number;
  classTeacherRemarks: string;
  principalRemarks: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Published';
  createdAt: string;
  publishedAt?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Leave' | 'Holiday';
  markedBy: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  classId: string;
  assignedDate: string;
  dueDate: string;
  maxMarks?: number;
  status: 'Active' | 'Closed';
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt?: string;
  status: 'Pending' | 'Submitted' | 'Late' | 'Graded';
  marksObtained?: number;
  feedback?: string;
}

export interface TeacherFeedback {
  id: string;
  studentId: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar?: string;
  subjectId: string;
  subjectName: string;
  date: string;
  strengths: string;
  improvements: string;
  behaviour: string;
  participation: string;
  assignmentPerformance: string;
  suggestions: string;
  overallRemarks: string;
  status: 'Draft' | 'Published';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Examination' | 'Holiday' | 'Event' | 'Academic' | 'Emergency';
  targetAudience: ('student' | 'parent' | 'teacher' | 'all')[];
  createdBy: string;
  createdAt: string;
  publishedAt?: string;
  expiresAt?: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Draft' | 'Published' | 'Archived';
}

export interface ParentSuggestion {
  id: string;
  parentId: string;
  studentId: string;
  category: string;
  subject?: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Submitted' | 'Under Review' | 'Responded' | 'Resolved';
  submittedAt: string;
  response?: string;
  respondedAt?: string;
}

export interface TimetableEntry {
  id: string;
  classId: string;
  day: string;
  periodNumber: number;
  startTime: string;
  endTime: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  isBreak?: boolean;
  breakLabel?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AIInsight {
  id: string;
  studentId: string;
  type: 'performance' | 'attendance' | 'behavior' | 'recommendation';
  insight: string;
  subject?: string;
  createdAt: string;
}
