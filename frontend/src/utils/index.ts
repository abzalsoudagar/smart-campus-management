import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const d = new Date(dateString);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  const d = new Date(dateString);
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(dateString: string): string {
  const d = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(dateString);
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length)}...`;
}

export function computeAttendancePercentage(attended: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((attended / total) * 100 * 100) / 100;
}

export function classesNeededForTarget(
  attended: number,
  total: number,
  targetPercent: number,
): { classesNeeded: number; newTotal: number; newAttended: number } {
  if (targetPercent >= 100) {
    return { classesNeeded: 0, newTotal: total, newAttended: attended };
  }
  let classesNeeded = 0;
  while (
    computeAttendancePercentage(attended + classesNeeded, total + classesNeeded) <
    targetPercent
  ) {
    classesNeeded += 1;
    if (classesNeeded > 10000) break; // safety guard
  }
  return {
    classesNeeded,
    newTotal: total + classesNeeded,
    newAttended: attended + classesNeeded,
  };
}

export const ROLE_LABELS: Record<string, string> = {
  student: 'Student',
  faculty: 'Faculty',
  admin: 'Administrator',
};

export const ROLE_COLORS: Record<string, string> = {
  student: 'brand',
  faculty: 'accent',
  admin: 'warning',
};

export const DEPARTMENTS = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' },
  { id: 3, name: 'Electrical & Electronics Engineering', code: 'EEE' },
  { id: 4, name: 'Mechanical Engineering', code: 'ME' },
  { id: 5, name: 'Civil Engineering', code: 'CE' },
  { id: 6, name: 'Information Science & Engineering', code: 'ISE' },
];

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const EVENT_CATEGORIES = [
  'Technical',
  'Cultural',
  'Sports',
  'Workshop',
  'Seminar',
  'Placement',
  'Other',
];

export const FEEDBACK_CATEGORIES = [
  { value: 'academic', label: 'Academics' },
  { value: 'faculty', label: 'Faculty' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'hostel', label: 'Hostel' },
  { value: 'laboratory', label: 'Laboratory' },
  { value: 'campus_facilities', label: 'Campus Facilities' },
];
