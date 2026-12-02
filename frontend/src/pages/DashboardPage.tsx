import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  TrendingUp,
  Clock,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react';
import { reportsApi } from '../services/api';
import { StatCard, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge, StatusBadge } from '../components/ui/Badge';
import { formatDate, cn, getInitials } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';
import type { DashboardStats } from '../types';

interface QuickAction {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  color: string;
  roles: string[];
}

const quickActions: QuickAction[] = [
  { label: 'Academic Assistance', icon: BookOpen, path: '/academic-assistance', color: 'bg-primary-100 text-primary-700', roles: ['student', 'faculty'] },
  { label: 'Student Performance', icon: TrendingUp, path: '/student-performance', color: 'bg-emerald-100 text-emerald-700', roles: ['student', 'faculty', 'admin'] },
  { label: 'Attendance', icon: Calendar, path: '/attendance', color: 'bg-amber-100 text-amber-700', roles: ['student', 'faculty', 'admin'] },
  { label: 'Events', icon: Activity, path: '/events', color: 'bg-purple-100 text-purple-700', roles: ['student', 'faculty', 'admin'] },
  { label: 'Career Guidance', icon: Award, path: '/career', color: 'bg-pink-100 text-pink-700', roles: ['student'] },
  { label: 'Resources', icon: BookOpen, path: '/resources', color: 'bg-teal-100 text-teal-700', roles: ['faculty', 'admin'] },
  { label: 'AI Content', icon: Activity, path: '/ai-content', color: 'bg-indigo-100 text-indigo-700', roles: ['faculty', 'admin'] },
  { label: 'Reports', icon: TrendingUp, path: '/admin/reports', color: 'bg-slate-100 text-slate-700', roles: ['admin'] },
];

export function DashboardPage() {
  const { user, hasRole } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await reportsApi.getDashboardStats();
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const filteredActions = quickActions.filter((action) =>
    user ? action.roles.includes(user.role) : false
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <StatCard key={i} title="Loading..." value="—" icon={<div className="w-6 h-6" />} iconBg="bg-slate-200" />
          ))}
        </div>
      </div>
    );
  }

  const getRoleStats = () => {
    if (!user || !stats) return [];
    
    if (user.role === 'admin') {
      return [
        { title: 'Total Students', value: stats.total_students, icon: Users, iconBg: 'bg-primary-100 text-primary-600', trend: { value: 5, label: 'vs last month' } },
        { title: 'Total Faculty', value: stats.total_faculty, icon: GraduationCap, iconBg: 'bg-emerald-100 text-emerald-600', trend: { value: 2, label: 'vs last month' } },
        { title: 'Total Courses', value: stats.total_courses, icon: BookOpen, iconBg: 'bg-amber-100 text-amber-600' },
        { title: 'Upcoming Events', value: stats.upcoming_events, icon: Calendar, iconBg: 'bg-purple-100 text-purple-600', trend: { value: 3, label: 'this week' } },
      ];
    } else if (user.role === 'faculty') {
      return [
        { title: 'My Students', value: stats.total_students || 0, icon: Users, iconBg: 'bg-primary-100 text-primary-600' },
        { title: 'Subjects Teaching', value: 5, icon: BookOpen, iconBg: 'bg-emerald-100 text-emerald-600' },
        { title: 'Pending Attendance', value: 3, icon: Calendar, iconBg: 'bg-amber-100 text-amber-600' },
        { title: 'Upcoming Events', value: stats.upcoming_events, icon: Calendar, iconBg: 'bg-purple-100 text-purple-600' },
      ];
    } else {
      return [
        { title: 'My Attendance', value: '87%', icon: Calendar, iconBg: 'bg-primary-100 text-primary-600', trend: { value: 2, label: 'this month' } },
        { title: 'Avg. Marks', value: '78%', icon: Award, iconBg: 'bg-emerald-100 text-emerald-600', trend: { value: 5, label: 'vs last sem' } },
        { title: 'Registered Events', value: 3, icon: Calendar, iconBg: 'bg-purple-100 text-purple-600' },
        { title: 'Study Materials', value: 12, icon: BookOpen, iconBg: 'bg-amber-100 text-amber-600' },
      ];
    }
  };

  const roleStats = getRoleStats();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.full_name?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-slate-500 mt-1">
            Here's an overview of your {user?.role === 'admin' ? 'campus' : user?.role === 'faculty' ? 'teaching' : 'academic'} dashboard
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="primary" className="capitalize">{user?.role}</Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {roleStats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={<stat.icon className="w-6 h-6" />}
            iconBg={stat.iconBg}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <CardHeader>
          <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
          <p className="text-sm text-slate-500">Navigate to frequently used features</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 p-4">
            {filteredActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.path}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-xl transition-all hover:bg-slate-50',
                    'border border-transparent hover:border-slate-200'
                  )}
                >
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', action.color)}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-slate-700 text-center">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </CardBody>
      </div>

      {/* Recent Activity & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <div className="card">
          <CardHeader action={
            <Link to="/events" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all
            </Link>
          }>
            <h2 className="text-lg font-semibold text-slate-900">Upcoming Events</h2>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y divide-slate-200">
              {[
                { title: 'Technical Symposium 2024', date: '2024-11-15', time: '09:00', venue: 'Main Auditorium', status: 'upcoming' },
                { title: 'Industry Expert Talk - 5G Technology', date: '2024-10-20', time: '14:00', venue: 'Seminar Hall 1', status: 'upcoming' },
                { title: 'Hackathon - IoT Solutions', date: '2024-11-30', time: '10:00', venue: 'Computer Lab 1 & 2', status: 'upcoming' },
              ].map((event, index) => (
                <Link key={index} to="/events" className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{event.title}</p>
                    <p className="text-sm text-slate-500">{formatDate(event.date)} at {event.time} • {event.venue}</p>
                  </div>
                  <StatusBadge status={event.status} />
                </Link>
              ))}
            </div>
          </CardBody>
        </div>

        {/* Recent Activity / Notifications */}
        <div className="card">
          <CardHeader action={
            <Link to="/notifications" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all
            </Link>
          }>
            <h2 className="text-lg font-semibold text-slate-900">
              {user?.role === 'student' ? 'Recent Activity' : 'Notifications'}
            </h2>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y divide-slate-200">
              {[
                { title: 'New Assignment Posted', desc: 'Mathematics - Chapter 5 due tomorrow', time: '2 hours ago', icon: BookOpen, color: 'bg-primary-100 text-primary-600' },
                { title: 'Grade Updated', desc: 'Physics lab report graded: 85/100', time: '5 hours ago', icon: Award, color: 'bg-emerald-100 text-emerald-600' },
                { title: 'Event Registration Confirmed', desc: 'Technical Symposium 2024', time: '1 day ago', icon: Calendar, color: 'bg-purple-100 text-purple-600' },
                { title: 'Attendance Marked', desc: 'Present in Digital Logic Design', time: '2 days ago', icon: Clock, color: 'bg-amber-100 text-amber-600' },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-4 hover:bg-slate-50">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', activity.color)}>
                    <activity.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">{activity.title}</p>
                    <p className="text-sm text-slate-500">{activity.desc}</p>
                    <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </div>
      </div>

      {/* Performance Charts for Students */}
      {user?.role === 'student' && (
        <div className="card">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-900">Academic Progress</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Attendance Trend */}
              <div>
                <h3 className="font-medium text-slate-900 mb-4">Attendance Trend</h3>
                <div className="h-48 bg-slate-50 rounded-lg flex items-center justify-center">
                  <span className="text-slate-400">Chart placeholder - Attendance trend over semester</span>
                </div>
              </div>
              {/* Marks Distribution */}
              <div>
                <h3 className="font-medium text-slate-900 mb-4">Marks Distribution</h3>
                <div className="h-48 bg-slate-50 rounded-lg flex items-center justify-center">
                  <span className="text-slate-400">Chart placeholder - Subject-wise marks</span>
                </div>
              </div>
            </div>
          </CardBody>
        </div>
      )}

      {/* Admin Quick Stats */}
      {user?.role === 'admin' && (
        <div className="card">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-900">System Overview</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-500">Departments</p>
                <p className="text-2xl font-bold text-slate-900">{stats?.total_departments || 4}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-500">Avg. Attendance</p>
                <p className="text-2xl font-bold text-slate-900">{stats?.average_attendance || 85}%</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-500">Active Users (24h)</p>
                <p className="text-2xl font-bold text-slate-900">1,234</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-500">AI Requests Today</p>
                <p className="text-2xl font-bold text-slate-900">456</p>
              </div>
            </div>
          </CardBody>
        </div>
      )}
    </div>
  );
}