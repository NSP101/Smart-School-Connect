import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateGrade(percentage: number): string {
  if (percentage >= 91) return 'A+';
  if (percentage >= 81) return 'A';
  if (percentage >= 71) return 'B+';
  if (percentage >= 61) return 'B';
  if (percentage >= 51) return 'C';
  if (percentage >= 41) return 'D';
  return 'F';
}

export function getGradeColor(grade: string): string {
  switch (grade) {
    case 'A+': return 'text-emerald-600 bg-emerald-50';
    case 'A': return 'text-green-600 bg-green-50';
    case 'B+': return 'text-blue-600 bg-blue-50';
    case 'B': return 'text-indigo-600 bg-indigo-50';
    case 'C': return 'text-yellow-600 bg-yellow-50';
    case 'D': return 'text-orange-600 bg-orange-50';
    case 'F': return 'text-red-600 bg-red-50';
    default: return 'text-gray-600 bg-gray-50';
  }
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateLong(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'active':
    case 'present':
    case 'submitted':
    case 'published':
    case 'resolved':
    case 'approved':
      return 'text-green-700 bg-green-50 border-green-200';
    case 'inactive':
    case 'absent':
    case 'overdue':
    case 'rejected':
      return 'text-red-700 bg-red-50 border-red-200';
    case 'leave':
    case 'pending':
    case 'under review':
    case 'draft':
      return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    case 'graded':
    case 'responded':
    case 'pending approval':
      return 'text-blue-700 bg-blue-50 border-blue-200';
    default:
      return 'text-gray-700 bg-gray-50 border-gray-200';
  }
}

export function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const today = new Date('2026-12-09');
  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getAttendanceColor(status: string): string {
  switch (status) {
    case 'Present': return 'bg-green-500';
    case 'Absent': return 'bg-red-500';
    case 'Leave': return 'bg-yellow-500';
    case 'Holiday': return 'bg-gray-300';
    default: return 'bg-gray-100';
  }
}

export function subjectColors(subject: string): string {
  const map: Record<string, string> = {
    'Mathematics': '#4F46E5',
    'Science': '#0D9488',
    'English': '#7C3AED',
    'Hindi': '#D97706',
    'Social Studies': '#DC2626',
    'Computer Science': '#0EA5E9',
    'Physics': '#059669',
    'Chemistry': '#DB2777',
    'Biology': '#65A30D',
    'Sanskrit': '#9333EA',
  };
  return map[subject] || '#64748B';
}
