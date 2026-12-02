import { useState } from 'react';
import { Link, useLocation, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Calendar,
  MessageSquare,
  CalendarDays,
  Briefcase,
  Building2,
  FileText,
  Shield,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
  Award,
} from 'lucide-react';
import { cn } from '../../utils/helpers';
import { useAuth } from '../../contexts/AuthContext';
import { NavItem } from '../../types';

const navigationItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['student', 'faculty', 'admin'] },
  { label: 'Academic Assistance', icon: BookOpen, path: '/academic-assistance', roles: ['student', 'faculty'] },
  { label: 'Student Performance', icon: BarChart2, path: '/student-performance', roles: ['student', 'faculty', 'admin'] },
  { label: 'Attendance Analysis', icon: Calendar, path: '/attendance', roles: ['student', 'faculty', 'admin'] },
  { label: 'Feedback Analysis', icon: MessageSquare, path: '/feedback', roles: ['student', 'faculty', 'admin'] },
  { label: 'Event Management', icon: CalendarDays, path: '/events', roles: ['student', 'faculty', 'admin'] },
  { label: 'Career Guidance', icon: Briefcase, path: '/career', roles: ['student'] },
  { label: 'Resource Management', icon: Building2, path: '/resources', roles: ['faculty', 'admin'] },
  { label: 'AI Content Generation', icon: FileText, path: '/ai-content', roles: ['faculty', 'admin'] },
  { label: 'Responsible AI', icon: Shield, path: '/responsible-ai', roles: ['student', 'faculty', 'admin'] },
  { label: 'Settings', icon: Settings, path: '/settings', roles: ['student', 'faculty', 'admin'] },
];

const adminOnlyItems: NavItem[] = [
  { label: 'User Management', icon: Users, path: '/admin/users', roles: ['admin'] },
  { label: 'Departments & Courses', icon: Building2, path: '/admin/departments', roles: ['admin'] },
  { label: 'Reports', icon: BarChart2, path: '/admin/reports', roles: ['admin'] },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout, hasRole } = useAuth();

  const filteredItems = navigationItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  const filteredAdminItems = adminOnlyItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 transition-all duration-300 flex flex-col',
          collapsed ? 'w-20' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className={cn('flex items-center justify-between h-16 px-4 border-b border-slate-200', collapsed && 'justify-center')}>
          {!collapsed && (
            <Link to="/dashboard" className="flex items-center gap-2" aria-label="Go to Dashboard">
              <GraduationCap className="w-8 h-8 text-primary-600" />
              <span className="font-bold text-xl text-slate-900">GMU Campus</span>
            </Link>
          )}
          {collapsed && (
            <Link to="/dashboard" className="p-2" aria-label="Go to Dashboard">
              <GraduationCap className="w-8 h-8 text-primary-600" />
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              'p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors',
              collapsed && 'hidden lg:block'
            )}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Main navigation">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'sidebar-link group',
                  isActive && 'sidebar-link-active'
                )}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={cn('sidebar-link-icon flex-shrink-0', isActive && 'text-primary-600')} aria-hidden="true" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}

          {filteredAdminItems.length > 0 && (
            <>
              <div className={cn('pt-4 mt-4 border-t border-slate-200', collapsed && 'hidden')}>
                <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Administration
                </p>
              </div>
              {filteredAdminItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
                
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'sidebar-link group',
                      isActive && 'sidebar-link-active'
                    )}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className={cn('sidebar-link-icon flex-shrink-0', isActive && 'text-primary-600')} aria-hidden="true" />
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                );
              })}
            </>
          )}
        </nav>

        {/* User section */}
        <div className={cn('p-4 border-t border-slate-200', collapsed && 'hidden')}>
          {user && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
                {user.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{user.full_name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={cn(
              'w-full mt-3 flex items-center gap-3 px-3 py-2 text-slate-600 rounded-lg hover:bg-slate-100 hover:text-red-600 transition-colors',
              collapsed && 'justify-center px-2'
            )}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}