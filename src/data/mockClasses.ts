import { ClassInfo, Subject, TimetableEntry } from '../types';

export const mockClasses: ClassInfo[] = [
  { id: 'CLS001', name: '10', section: 'A', classTeacherId: 'TCH001', subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science'], studentCount: 32, room: 'Room 201' },
  { id: 'CLS002', name: '10', section: 'B', classTeacherId: 'TCH002', subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science'], studentCount: 30, room: 'Room 202' },
  { id: 'CLS003', name: '9', section: 'A', classTeacherId: 'TCH004', subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science'], studentCount: 35, room: 'Room 101' },
  { id: 'CLS004', name: '9', section: 'B', classTeacherId: 'TCH005', subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science'], studentCount: 33, room: 'Room 102' },
  { id: 'CLS005', name: '8', section: 'A', classTeacherId: 'TCH003', subjects: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies'], studentCount: 36, room: 'Room 103' },
];

export const mockSubjects: Subject[] = [
  { id: 'SUB001', name: 'Mathematics', code: 'MATH10', teacherId: 'TCH001', classId: 'CLS001' },
  { id: 'SUB002', name: 'Science', code: 'SCI10', teacherId: 'TCH001', classId: 'CLS001' },
  { id: 'SUB003', name: 'English', code: 'ENG10', teacherId: 'TCH002', classId: 'CLS001' },
  { id: 'SUB004', name: 'Hindi', code: 'HIN10', teacherId: 'TCH003', classId: 'CLS001' },
  { id: 'SUB005', name: 'Social Studies', code: 'SST10', teacherId: 'TCH002', classId: 'CLS001' },
  { id: 'SUB006', name: 'Computer Science', code: 'CS10', teacherId: 'TCH004', classId: 'CLS001' },
];

export const mockTimetable: TimetableEntry[] = [
  // Monday
  { id: 'TT001', classId: 'CLS001', day: 'Monday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT002', classId: 'CLS001', day: 'Monday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT003', classId: 'CLS001', day: 'Monday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT004', classId: 'CLS001', day: 'Monday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: 'TCH001', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT005', classId: 'CLS001', day: 'Monday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB004', subjectName: 'Hindi', teacherId: 'TCH003', teacherName: 'Sunita Rao' },
  { id: 'TT006', classId: 'CLS001', day: 'Monday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT007', classId: 'CLS001', day: 'Monday', periodNumber: 7, startTime: '12:00', endTime: '12:45', subjectId: 'SUB001', subjectName: '', teacherId: 'TCH001', teacherName: '', isBreak: true, breakLabel: 'Lunch Break' },
  { id: 'TT008', classId: 'CLS001', day: 'Monday', periodNumber: 8, startTime: '12:45', endTime: '13:30', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
  { id: 'TT009', classId: 'CLS001', day: 'Monday', periodNumber: 9, startTime: '13:30', endTime: '14:15', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },

  // Tuesday
  { id: 'TT010', classId: 'CLS001', day: 'Tuesday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT011', classId: 'CLS001', day: 'Tuesday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT012', classId: 'CLS001', day: 'Tuesday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT013', classId: 'CLS001', day: 'Tuesday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT014', classId: 'CLS001', day: 'Tuesday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT015', classId: 'CLS001', day: 'Tuesday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
  { id: 'TT016', classId: 'CLS001', day: 'Tuesday', periodNumber: 7, startTime: '12:00', endTime: '12:45', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Lunch Break' },
  { id: 'TT017', classId: 'CLS001', day: 'Tuesday', periodNumber: 8, startTime: '12:45', endTime: '13:30', subjectId: 'SUB004', subjectName: 'Hindi', teacherId: 'TCH003', teacherName: 'Sunita Rao' },
  { id: 'TT018', classId: 'CLS001', day: 'Tuesday', periodNumber: 9, startTime: '13:30', endTime: '14:15', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },

  // Wednesday
  { id: 'TT019', classId: 'CLS001', day: 'Wednesday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT020', classId: 'CLS001', day: 'Wednesday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB004', subjectName: 'Hindi', teacherId: 'TCH003', teacherName: 'Sunita Rao' },
  { id: 'TT021', classId: 'CLS001', day: 'Wednesday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT022', classId: 'CLS001', day: 'Wednesday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT023', classId: 'CLS001', day: 'Wednesday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT024', classId: 'CLS001', day: 'Wednesday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT025', classId: 'CLS001', day: 'Wednesday', periodNumber: 7, startTime: '12:00', endTime: '12:45', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Lunch Break' },
  { id: 'TT026', classId: 'CLS001', day: 'Wednesday', periodNumber: 8, startTime: '12:45', endTime: '13:30', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
  { id: 'TT027', classId: 'CLS001', day: 'Wednesday', periodNumber: 9, startTime: '13:30', endTime: '14:15', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },

  // Thursday
  { id: 'TT028', classId: 'CLS001', day: 'Thursday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT029', classId: 'CLS001', day: 'Thursday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT030', classId: 'CLS001', day: 'Thursday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB004', subjectName: 'Hindi', teacherId: 'TCH003', teacherName: 'Sunita Rao' },
  { id: 'TT031', classId: 'CLS001', day: 'Thursday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT032', classId: 'CLS001', day: 'Thursday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT033', classId: 'CLS001', day: 'Thursday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT034', classId: 'CLS001', day: 'Thursday', periodNumber: 7, startTime: '12:00', endTime: '12:45', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Lunch Break' },
  { id: 'TT035', classId: 'CLS001', day: 'Thursday', periodNumber: 8, startTime: '12:45', endTime: '13:30', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
  { id: 'TT036', classId: 'CLS001', day: 'Thursday', periodNumber: 9, startTime: '13:30', endTime: '14:15', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },

  // Friday
  { id: 'TT037', classId: 'CLS001', day: 'Friday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT038', classId: 'CLS001', day: 'Friday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
  { id: 'TT039', classId: 'CLS001', day: 'Friday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT040', classId: 'CLS001', day: 'Friday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT041', classId: 'CLS001', day: 'Friday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT042', classId: 'CLS001', day: 'Friday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB004', subjectName: 'Hindi', teacherId: 'TCH003', teacherName: 'Sunita Rao' },
  { id: 'TT043', classId: 'CLS001', day: 'Friday', periodNumber: 7, startTime: '12:00', endTime: '12:45', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Lunch Break' },
  { id: 'TT044', classId: 'CLS001', day: 'Friday', periodNumber: 8, startTime: '12:45', endTime: '13:30', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT045', classId: 'CLS001', day: 'Friday', periodNumber: 9, startTime: '13:30', endTime: '14:15', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },

  // Saturday
  { id: 'TT046', classId: 'CLS001', day: 'Saturday', periodNumber: 1, startTime: '08:00', endTime: '08:45', subjectId: 'SUB001', subjectName: 'Mathematics', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT047', classId: 'CLS001', day: 'Saturday', periodNumber: 2, startTime: '08:45', endTime: '09:30', subjectId: 'SUB003', subjectName: 'English', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT048', classId: 'CLS001', day: 'Saturday', periodNumber: 3, startTime: '09:30', endTime: '10:15', subjectId: 'SUB005', subjectName: 'Social Studies', teacherId: 'TCH002', teacherName: 'Ramesh Gupta' },
  { id: 'TT049', classId: 'CLS001', day: 'Saturday', periodNumber: 4, startTime: '10:15', endTime: '10:30', subjectId: 'SUB001', subjectName: '', teacherId: '', teacherName: '', isBreak: true, breakLabel: 'Short Break' },
  { id: 'TT050', classId: 'CLS001', day: 'Saturday', periodNumber: 5, startTime: '10:30', endTime: '11:15', subjectId: 'SUB002', subjectName: 'Science', teacherId: 'TCH001', teacherName: 'Priya Sharma' },
  { id: 'TT051', classId: 'CLS001', day: 'Saturday', periodNumber: 6, startTime: '11:15', endTime: '12:00', subjectId: 'SUB006', subjectName: 'Computer Science', teacherId: 'TCH004', teacherName: 'Anil Kapoor' },
];
