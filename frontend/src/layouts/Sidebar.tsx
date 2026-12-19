import * as React from 'react';
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Link } from 'react-router-dom'
import { cn } from '@/utils'
import { LayoutDashboard, BookOpen, Clock, Users, FileText, GraduationCap, ShieldAlert, Settings, LogOut, Mail, Calendar, Bot, MapPin, Briefcase, ClipboardList, PieChart, FolderKanban, Activity, Database } from 'lucide-react'

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
  badge?: string;
}

interface SidebarProps {
  role: 'student' | 'faculty' | 'admin';
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
  userName?: string;
  userRole?: string;
}

const STUDENT_NAV: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
  { label: 'My Academics', icon: BookOpen, path: '/student/academics' },
  { label: 'Attendance', icon: Activity, path: '/student/attendance', badge: 'Low' },
  { label: 'Performance', icon: Activity, path: '/student/performance' },
  { label: 'AI Study Assistant', icon: Bot, path: '/student/ai-study' },
  { label: 'AI Campus Assistant', icon: Mail, path: '/student/ai-assistant' },
  { label: 'Timetable', icon: Calendar, path: '/student/timetable' },
  { label: 'Campus Events', icon: Calendar, path: '/student/events' },
  { label: 'Career Guidance', icon: Briefcase, path: '/student/career' },
  { label: 'Feedback', icon: ClipboardList, path: '/student/feedback' },
  { label: 'Grievances', icon: ShieldAlert, path: '/student/grievances' },
  { label: 'Campus Map', icon: MapPin, path: '/student/campus-map' },
  { label: 'Lost & Found', icon: FolderKanban, path: '/student/lost-found' },
];

const FACULTY_NAV: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/faculty/dashboard' },
  { label: 'My Students', icon: Users, path: '/faculty/students' },
  { label: 'Attendance', icon: Activity, path: '/faculty/attendance' },
  { label: 'Marks', icon: BookOpen, path: '/faculty/marks' },
  { label: 'Assignments', icon: FileText, path: '/faculty/assignments' },
  { label: 'Study Material', icon: FolderKanban, path: '/faculty/study-material' },
  { label: 'Timetable', icon: Calendar, path: '/faculty/timetable' },
  { label: 'Events', icon: Calendar, path: '/faculty/events' },
  { label: 'Feedback', icon: ClipboardList, path: '/faculty/feedback' },
  { label: 'Announcements', icon: Mail, path: '/faculty/announcements' },
  { label: 'AI Faculty Assistant', icon: Bot, path: '/faculty/ai-assistant' },
];

const ADMIN_NAV: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'Students', icon: Users, path: '/admin/students' },
  { label: 'Faculty', icon: Users, path: '/admin/faculty' },
  { label: 'Departments', icon: SettingsIcon, path: '/admin/departments' },
  { label: 'Courses', icon: BookOpen, path: '/admin/courses' },
  { label: 'Attendance', icon: Activity, path: '/admin/attendance' },
  { label: 'Performance', icon: PieChart, path: '/admin/performance' },
  { label: 'Events', icon: Calendar, path: '/admin/events' },
  { label: 'Resources', icon: Database, path: '/admin/resources' },
  { label: 'Placements', icon: Briefcase, path: '/admin/placements' },
  { label: 'Grievances', icon: ShieldAlert, path: '/admin/grievances' },
  { label: 'Analytics', icon: Activity, path: '/admin/analytics' },
  { label: 'AI Management', icon: Database, path: '/admin/ai-management' },
  { label: 'Reports', icon: ClipboardList, path: '/admin/reports' },
];

function SettingsIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 13v6h20v-6H2z" />
      <path d="M2 13V7l8 5 8-5v6h-2a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2a2 2 0 0 1-2 2z" />
    </svg>
  );
}

export function Sidebar({ role, isCollapsed, setIsCollapsed, userName, userRole }: SidebarProps) {
  const navigate = useNavigate();
  const { switchRole } = useAuth();

  const nav = role === 'student' ? STUDENT_NAV : role === 'faculty' ? FACULTY_NAV : ADMIN_NAV;

  const isActive = (path: string) => {
    const loc = window.location.pathname;
    return path === '/' ? loc === path : loc.startsWith(path) && path !== '/';
  };

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex flex-col transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64',
        'bg-ink-sidebar border-r border-ink-border',
      )}
    >
      <div className="flex items-center justify-between h-14 px-3 bg-ink-sidebar border-b border-ink-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-300/10 border border-brand-300/20 flex items-center justify-center text-brand-300 font-bold text-xs tracking-wider">
              GM
            </div>
            <span className="font-bold text-ink-text text-sm tracking-tight">Smart Campus Management</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 text-ink-textMuted hover:text-brand-300 transition-colors rounded-lg hover:bg-ink-surface"
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7"/></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4"/></svg>
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {nav.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors',
                active
                  ? 'bg-brand-500/10 text-brand-300 border-r-2 border-brand-500'
                  : 'text-ink-textMuted hover:bg-ink-surface hover:text-ink-text',
              )}
            >
              <item.icon className={cn('w-5 h-5 shrink-0 transition-colors', active ? 'text-brand-300' : 'text-ink-textDim')} />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
              {item.badge && !isCollapsed && (
                <span className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/10 text-brand-300 border border-brand-500/20">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-ink-border">
        {!isCollapsed && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-ink-card border border-ink-border overflow-hidden">
                {userName ? userName.split(' ').map((n) => n[0]).join('') : 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-text truncate">{userName || 'User'}</p>
                <p className="text-xs text-ink-textMuted truncate">{userRole || role}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => switchRole(role)}
                className="text-xs text-ink-textMuted hover:text-brand-300 py-1.5 border border-ink-border rounded-lg hover:bg-ink-surface transition-colors"
                title="Dev: re-select role"
              >
                Role
              </button>
              <button
                onClick={() => switchRole(role as any)}
                className="text-xs text-ink-textMuted hover:text-brand-300 py-1.5 border border-ink-border rounded-lg hover:bg-ink-surface transition-colors"
              >
                Settings
              </button>
            </div>
          </div>
        )}
        <div className="mt-3 pt-2 border-t border-ink-border/50">
          <button
            onClick={() => { localStorage.removeItem('access_token'); localStorage.removeItem('user'); window.location.href = '/login'; }}
            className={cn(
              'w-full flex items-center gap-2 px-3 py-2.5 text-xs font-medium rounded-lg transition-colors',
              'text-danger hover:bg-danger/10 hover:text-danger border border-transparent',
            )}
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
