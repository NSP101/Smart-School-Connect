import { AttendanceRecord } from '../types';

const generateAttendance = (studentId: string, classId: string): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const statuses: AttendanceRecord['status'][] = ['Present', 'Present', 'Present', 'Present', 'Absent', 'Present', 'Present', 'Present', 'Leave', 'Present'];
  
  // Generate for June to November 2026
  const months = [
    { year: 2026, month: 6, days: 25 },
    { year: 2026, month: 7, days: 26 },
    { year: 2026, month: 8, days: 24 },
    { year: 2026, month: 9, days: 22 },
    { year: 2026, month: 10, days: 25 },
    { year: 2026, month: 11, days: 20 },
  ];

  let id = 1;
  months.forEach(({ year, month, days }) => {
    for (let day = 1; day <= days; day++) {
      const date = new Date(year, month - 1, day);
      const dayOfWeek = date.getDay();
      if (dayOfWeek !== 0) { // Skip Sundays
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        records.push({
          id: `ATT${studentId}${id.toString().padStart(4, '0')}`,
          studentId,
          classId,
          date: `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`,
          status,
          markedBy: 'TCH001',
        });
        id++;
      }
    }
  });

  return records;
};

// Deterministic attendance for Arjun (STU001)
export const mockAttendance: AttendanceRecord[] = [
  // November 2026
  { id: 'ATT001', studentId: 'STU001', classId: 'CLS001', date: '2026-11-01', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT002', studentId: 'STU001', classId: 'CLS001', date: '2026-11-03', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT003', studentId: 'STU001', classId: 'CLS001', date: '2026-11-04', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT004', studentId: 'STU001', classId: 'CLS001', date: '2026-11-05', status: 'Absent', markedBy: 'TCH001' },
  { id: 'ATT005', studentId: 'STU001', classId: 'CLS001', date: '2026-11-06', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT006', studentId: 'STU001', classId: 'CLS001', date: '2026-11-07', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT007', studentId: 'STU001', classId: 'CLS001', date: '2026-11-08', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT008', studentId: 'STU001', classId: 'CLS001', date: '2026-11-10', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT009', studentId: 'STU001', classId: 'CLS001', date: '2026-11-11', status: 'Leave', markedBy: 'TCH001' },
  { id: 'ATT010', studentId: 'STU001', classId: 'CLS001', date: '2026-11-12', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT011', studentId: 'STU001', classId: 'CLS001', date: '2026-11-13', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT012', studentId: 'STU001', classId: 'CLS001', date: '2026-11-14', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT013', studentId: 'STU001', classId: 'CLS001', date: '2026-11-15', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT014', studentId: 'STU001', classId: 'CLS001', date: '2026-11-17', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT015', studentId: 'STU001', classId: 'CLS001', date: '2026-11-18', status: 'Absent', markedBy: 'TCH001' },
  { id: 'ATT016', studentId: 'STU001', classId: 'CLS001', date: '2026-11-19', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT017', studentId: 'STU001', classId: 'CLS001', date: '2026-11-20', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT018', studentId: 'STU001', classId: 'CLS001', date: '2026-11-21', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT019', studentId: 'STU001', classId: 'CLS001', date: '2026-11-22', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT020', studentId: 'STU001', classId: 'CLS001', date: '2026-11-24', status: 'Present', markedBy: 'TCH001' },
  // October 2026
  { id: 'ATT021', studentId: 'STU001', classId: 'CLS001', date: '2026-10-01', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT022', studentId: 'STU001', classId: 'CLS001', date: '2026-10-02', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT023', studentId: 'STU001', classId: 'CLS001', date: '2026-10-03', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT024', studentId: 'STU001', classId: 'CLS001', date: '2026-10-04', status: 'Absent', markedBy: 'TCH001' },
  { id: 'ATT025', studentId: 'STU001', classId: 'CLS001', date: '2026-10-06', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT026', studentId: 'STU001', classId: 'CLS001', date: '2026-10-07', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT027', studentId: 'STU001', classId: 'CLS001', date: '2026-10-08', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT028', studentId: 'STU001', classId: 'CLS001', date: '2026-10-09', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT029', studentId: 'STU001', classId: 'CLS001', date: '2026-10-10', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT030', studentId: 'STU001', classId: 'CLS001', date: '2026-10-11', status: 'Present', markedBy: 'TCH001' },
  // September 2026
  { id: 'ATT031', studentId: 'STU001', classId: 'CLS001', date: '2026-09-01', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT032', studentId: 'STU001', classId: 'CLS001', date: '2026-09-02', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT033', studentId: 'STU001', classId: 'CLS001', date: '2026-09-03', status: 'Leave', markedBy: 'TCH001' },
  { id: 'ATT034', studentId: 'STU001', classId: 'CLS001', date: '2026-09-04', status: 'Present', markedBy: 'TCH001' },
  { id: 'ATT035', studentId: 'STU001', classId: 'CLS001', date: '2026-09-05', status: 'Present', markedBy: 'TCH001' },
];

export const getAttendanceByStudent = (studentId: string) =>
  mockAttendance.filter(a => a.studentId === studentId);

export const getAttendanceSummary = (studentId: string) => {
  const records = getAttendanceByStudent(studentId);
  const present = records.filter(r => r.status === 'Present').length;
  const absent = records.filter(r => r.status === 'Absent').length;
  const leave = records.filter(r => r.status === 'Leave').length;
  const total = records.length;
  return {
    present,
    absent,
    leave,
    total,
    percentage: total > 0 ? Math.round((present / total) * 100) : 0,
  };
};

export const mockMonthlyAttendance = [
  { month: 'Jun', present: 23, absent: 1, leave: 1, total: 25 },
  { month: 'Jul', present: 24, absent: 1, leave: 1, total: 26 },
  { month: 'Aug', present: 22, absent: 2, leave: 0, total: 24 },
  { month: 'Sep', present: 20, absent: 1, leave: 1, total: 22 },
  { month: 'Oct', present: 23, absent: 2, leave: 0, total: 25 },
  { month: 'Nov', present: 17, absent: 2, leave: 1, total: 20 },
];
