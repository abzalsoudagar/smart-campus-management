import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Activity, Calendar, Users, Briefcase, Mail, ShieldAlert, MapPin, FolderKanban, Settings, BookOpen, Clock, Bot } from 'lucide-react';
import { cn } from '@/utils';

const STUDENT_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
  { label: 'Attendance', icon: Activity, path: '/student/attendance' },
  { label: 'AI Study', icon: BookOpen, path: '/student/ai-study' },
  { label: 'Events', icon: Calendar, path: '/student/events' },
  { label: 'More', icon: FolderKanban, path: '/student/feedback' },
];

const FACULTY_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/faculty/dashboard' },
  { label: 'Attendance', icon: Activity, path: '/faculty/attendance' },
  { label: 'Marks', icon: BookOpen, path: '/faculty/marks' },
  { label: 'Students', icon: Users, path: '/faculty/students' },
  { label: 'More', icon: FolderKanban, path: '/faculty/assignments' },
];

const ADMIN_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'Students', icon: Users, path: '/admin/students' },
  { label: 'Events', icon: Calendar, path: '/admin/events' },
  { label: 'Resources', icon: FolderKanban, path: '/admin/resources' },
  { label: 'More', icon: ShieldAlert, path: '/admin/analytics' },
];

interface BottomNavProps {
  role: 'student' | 'faculty' | 'admin';
}

export function BottomNav({ role }: BottomNavProps) {
  const location = useLocation();
  const nav = role === 'student' ? STUDENT_NAV : role === 'faculty' ? FACULTY_NAV : ADMIN_NAV;

  return (
    <div className="bottom-nav">
      {nav.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn('bottom-nav-item', isActive && 'active')}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-brand-300' : 'text-ink-textMuted'}`} />
            <span className={cn('text-[10px] font-medium mt-0.5', isActive ? 'text-brand-300' : 'text-ink-textMuted')}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}