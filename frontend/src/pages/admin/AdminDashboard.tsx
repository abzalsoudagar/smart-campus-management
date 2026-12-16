import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { StatisticCard, LoadingSkeleton } from '@/components/shared'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, BookOpen, Activity, Calendar, Settings } from 'lucide-react'
import { apiService } from '@/services'
import { cn } from '@/utils'

const COLORS = ['#D8C3A5', '#BBA88F', '#A99BCB', '#35B779', '#E5A84B'];

const DEPT_STATS = [
  { name: 'CSE', students: 120 },
  { name: 'ECE', students: 95 },
  { name: 'EEE', students: 78 },
  { name: 'Mechanical', students: 65 },
  { name: 'Civil', students: 55 },
];

const RECENT_ACTIVITY = [
  { actor: 'Admin', action: 'Added new student', target: 'Arjun Rao', time: '10m ago' },
  { actor: 'Dr. Sharma', action: 'Marked attendance', target: 'CS301 - Sem 5', time: '1h ago' },
  { actor: 'Faculty', action: 'Published marks', target: 'DBMS Internal 1', time: '3h ago' },
  { actor: 'Student', action: 'Submitted grievance', target: 'Hostel water issue', time: '5h ago' },
];

export function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.reports.getDashboardStats().then((d: any) => {
      if (d.data) {
        setStats(d.data);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4,5,6,7,8].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LoadingSkeleton height="300" /><LoadingSkeleton height="300" /><LoadingSkeleton height="300" />
        </div>
        <LoadingSkeleton height="300" />
      </div>
    );
  }

  const totalStudents = stats?.total_students ?? 450;
  const totalFaculty = stats?.total_faculty ?? 52;
  const totalDepts = stats?.total_departments ?? 6;
  const totalCourses = stats?.total_courses ?? 18;
  const avgAttendance = stats?.average_attendance ?? 87;
  const upcomingEvents = stats?.upcoming_events ?? 4;

  const handleQuick = (label: string) => {
    const map: Record<string, string> = {
      'Manage Students': '/admin/students',
      'Manage Faculty': '/admin/faculty',
      Departments: '/admin/departments',
      Courses: '/admin/courses',
      Reports: '/admin/reports',
      Analytics: '/admin/analytics',
    };
    navigate(map[label] || '/admin/dashboard');
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="text-2xl font-bold text-ink-text">University Administration Overview</h1>
            <p className="text-ink-textMuted">Centralized command centre for GM University, Davangere.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-textMuted">
            <Calendar className="w-4 h-4 mr-1" />
            Oct 2025
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <StatisticCard title="Total Students" value={totalStudents} trend={{ value: 12, positive: true }} icon={Users} />
          <StatisticCard title="Total Faculty" value={totalFaculty} trend={{ value: 3, positive: true }} icon={Users} />
          <StatisticCard title="Departments" value={totalDepts} icon={Settings} />
          <StatisticCard title="Active Courses" value={totalCourses} icon={BookOpen} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatisticCard title="Average Attendance" value={avgAttendance} trend={{ value: 1, positive: true }} icon={Activity} />
          <StatisticCard title="Registered Events" value={upcomingEvents} icon={Calendar} />
          <StatisticCard title="Active Grievances" value={2} trend={{ value: 0, positive: false }} />
          <StatisticCard title="Resource Utilization" value="78%" trend={{ value: 4, positive: true }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Department-wise Students</h2>
            <p className="text-xs text-ink-textMuted">Student distribution across departments</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="h-60">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={DEPT_STATS}
                    dataKey="students"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    labelLine={false}
                  >
                    {DEPT_STATS.map((_, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Attendance Analytics</h2>
            <p className="text-xs text-ink-textMuted">Campus-wide attendance trend</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="h-60 flex items-end gap-2">
              {[82, 87, 90, 85, 88, 91, 87].map((v, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${(v / 100) * 180}px` }} />
                  <span className="text-xs text-ink-textMuted">W{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-brand-300">{avgAttendance}%</span>
              <span className="text-xs text-ink-textMuted">Campus average</span>
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Academic Performance</h2>
            <p className="text-xs text-ink-textMuted">Semester average marks</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="h-60 flex items-end gap-2">
              {[{ name: 'Sem 1', v: 72 }, { name: 'Sem 2', v: 75 }, { name: 'Sem 3', v: 78 }, { name: 'Sem 4', v: 74 }, { name: 'Sem 5', v: 80 }].map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${(d.v / 100) * 180}px` }} />
                  <span className="text-xs text-ink-textMuted">{d.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-xs text-ink-textMuted">Current semester average: <span className="text-brand-300 font-medium">78.2%</span></div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Recent System Activities</h2>
              <p className="text-xs text-ink-textMuted">Latest actions across the portal</p>
            </div>
            <Link to="/admin/analytics" className="text-xs text-brand-300 hover:underline">View logs</Link>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y divide-ink-border">
              {RECENT_ACTIVITY.map((a) => (
                <div key={a.action} className="p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-300 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink-text">{a.actor} <span className="text-ink-textMuted font-normal">{a.action}</span> <span className="text-ink-textMuted font-normal">"{a.target}"</span></p>
                    <p className="text-xs text-ink-textMuted">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Pending Approvals</h2>
            <p className="text-xs text-ink-textMuted">Items requiring admin action</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                <div>
                  <p className="text-sm font-medium text-ink-text">Event: TechFest 2025</p>
                  <p className="text-xs text-ink-textMuted">Venue approval pending</p>
                </div>
                <Button size="sm" variant="brand-outline" onClick={() => {}}>Approve</Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                <div>
                  <p className="text-sm font-medium text-ink-text">New Course: Data Science</p>
                  <p className="text-xs text-ink-textMuted">Curriculum review pending</p>
                </div>
                <Button size="sm" variant="brand-outline" onClick={() => {}}>Review</Button>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Quick Actions</h2>
            <p className="text-xs text-ink-textMuted">Common administrator tasks</p>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {['Manage Students', 'Manage Faculty', 'Departments', 'Courses', 'Reports', 'Analytics'].map((label) => (
                <Button
                  key={label}
                  variant="ghost"
                  onClick={() => handleQuick(label)}
                  className="w-full justify-start text-ink-text hover:bg-ink-surface hover:text-brand-300 flex items-center gap-2"
                >
                  <span>{label}</span>
                </Button>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


