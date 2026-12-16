import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { StatisticCard, ChartCard, EmptyState, LoadingSkeleton } from '@/components/shared'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'
import { Activity, Clock, Calendar, Users, BookOpen, AlertTriangle, ArrowRight } from 'lucide-react'
import { computeAttendancePercentage } from '@/utils'
import { apiService } from '@/services'
import { cn } from '@/utils'

const COLORS = ['#D8C3A5', '#BBA88F', '#A99BCB', '#35B779', '#E5A84B'];

const RECENT_STUDENTS = [
  { name: 'Arjun Rao', usn: 'GMU22CS001', attendance: 85, status: 'Good' },
  { name: 'Sneha Reddy', usn: 'GMU22CS002', attendance: 92, status: 'Good' },
  { name: 'Rohan Verma', usn: 'GMU22CS003', attendance: 68, status: 'Low' },
  { name: 'Ananya Nair', usn: 'GMU22CS004', attendance: 90, status: 'Good' },
];

const PENDING_ASSIGNMENTS = [
  { title: 'Database Lab Report', due: 'Oct 10, 2025', submissions: 12 },
  { title: 'AI Quiz 2', due: 'Oct 12, 2025', submissions: 8 },
];

export function FacultyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const perfData = [
    { name: 'IA-1', value: 74 },
    { name: 'IA-2', value: 78 },
    { name: 'IA-3', value: 81 },
    { name: 'IA-4', value: 85 },
    { name: 'IA-5', value: 82 },
  ];

  useEffect(() => {
    apiService.reports.getDashboardStats().then((d: any) => {
      if (d.data) {
        setStats(d.data);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const totalStudents = stats?.total_students ?? 42;
  const totalClasses = stats?.total_courses ?? 5;
  const pendingAssignments = stats?.upcoming_events ?? 3;
  const attendanceCompletion = 94;

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LoadingSkeleton height="260" /><LoadingSkeleton height="260" /><LoadingSkeleton height="260" />
        </div>
        <LoadingSkeleton height="300" />
      </div>
    );
  }

  const handleQuickAction = (label: string) => {
    const map: Record<string, string> = {
      'Mark Attendance': '/faculty/attendance',
      'Enter Marks': '/faculty/marks',
      'Create Assignment': '/faculty/assignments',
      'Upload Study Material': '/faculty/study-material',
    };
    navigate(map[label] || '/faculty/dashboard');
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="text-2xl font-bold text-ink-text">Welcome back, Professor {user?.full_name}</h1>
            <p className="text-ink-textMuted">Your academic management workspace.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-textMuted">
            <Calendar className="w-4 h-4 mr-1" />
            Oct 2025
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatisticCard title="Total Students Assigned" value={totalStudents} trend={{ value: 3, positive: true }} icon={Users} />
          <StatisticCard title="Classes Scheduled" value={totalClasses} subtitle="This semester" icon={Calendar} />
          <StatisticCard title="Pending Assignments" value={pendingAssignments} subtitle="Needs evaluation" icon={Activity} />
          <StatisticCard title="Attendance Completion" value={attendanceCompletion} trend={{ value: 2, positive: true }} icon={Activity} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's schedule */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Today's Teaching Schedule</h2>
              <p className="text-xs text-ink-textMuted">Classes for today</p>
            </div>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {[
                { subject: 'Artificial Intelligence', faculty: 'You', classroom: 'Room 101', time: '09:00 - 10:30' },
                { subject: 'Computer Networks', faculty: 'You', classroom: 'Room 103', time: '11:00 - 12:30' },
              ].map((t, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div>
                    <p className="text-sm font-medium text-ink-text">{t.subject}</p>
                    <p className="text-xs text-ink-textMuted">{t.classroom}</p>
                  </div>
                  <span className="text-xs font-mono text-brand-300">{t.time}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Performance chart */}
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Class Performance</h2>
            <p className="text-xs text-ink-textMuted">Average marks trend</p>
          </CardHeader>
          <CardBody>
            <ChartCard title="Internal Marks Trend">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={perfData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#303238" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                  <YAxis axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1D2025', border: '1px solid #303238' }} />
                  <Legend />
                  <Bar dataKey="value" fill="#D8C3A5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </CardBody>
        </Card>

        {/* Low attendance */}
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Students Below 75%</h2>
            <p className="text-xs text-ink-textMuted">Needs academic support</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="p-4 bg-danger/5 border border-danger/10 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-danger mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-danger">1 student needs attention</p>
                  <p className="text-xs text-ink-textMuted mt-1">Rohan Verma (68%) is below the 75% threshold.</p>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Recent student activity */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Recent Student Activity</h2>
              <p className="text-xs text-ink-textMuted">Assigned students overview</p>
            </div>
            <Link to="/faculty/students" className="text-xs text-brand-300 hover:underline">View all students</Link>
          </CardHeader>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <Th>Student</Th>
                    <Th className="text-center">USN</Th>
                    <Th className="text-center">Attendance</Th>
                    <Th className="text-center">Status</Th>
                    <Th className="text-right">Action</Th>
                  </tr>
                </thead>
                <Tbody>
                  {RECENT_STUDENTS.map((s) => (
                    <Tr key={s.usn}>
                      <Td className="font-medium text-ink-text">{s.name}</Td>
                      <Td className="text-center text-xs font-mono text-ink-textMuted">{s.usn}</Td>
                      <Td className="text-center">{s.attendance}%</Td>
                      <Td className="text-center"><Badge variant={s.status === 'Good' ? 'success' : 'danger'}>{s.status}</Badge></Td>
                      <Td className="text-right">
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0"><ArrowRight className="w-4 h-4" /></Button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        {/* Assignment submissions */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Assignment Submissions</h2>
              <p className="text-xs text-ink-textMuted">Pending evaluation</p>
            </div>
            <Link to="/faculty/assignments" className="text-xs text-brand-300 hover:underline">View all</Link>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {PENDING_ASSIGNMENTS.map((a) => (
                <div key={a.title} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div>
                    <p className="text-sm font-medium text-ink-text">{a.title}</p>
                    <p className="text-xs text-ink-textMuted">Due {a.due}</p>
                  </div>
                  <span className="text-xs font-bold text-brand-300">{a.submissions}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Announcements */}
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Announcements</h2>
            <p className="text-xs text-ink-textMuted">Recent notices</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-ink-surface rounded-lg border border-ink-border">
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-text">Mid-semester schedule released</p>
                  <p className="text-xs text-ink-textMuted">Oct 12, 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-ink-surface rounded-lg border border-ink-border">
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-text">Guest lecture on ML</p>
                  <p className="text-xs text-ink-textMuted">Oct 10, 2025</p>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Quick Actions</h2>
            <p className="text-xs text-ink-textMuted">Common faculty tasks</p>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {['Mark Attendance', 'Enter Marks', 'Create Assignment', 'Upload Study Material'].map((label) => (
                <Button
                  key={label}
                  variant="ghost"
                  onClick={() => handleQuickAction(label)}
                  className="w-full justify-start text-ink-text hover:bg-ink-surface hover:text-brand-300 flex items-center gap-2"
                >
                  {label === 'Mark Attendance' ? <Activity className="w-4 h-4" /> : label === 'Enter Marks' ? <BookOpen className="w-4 h-4" /> : label === 'Create Assignment' ? <Clock className="w-4 h-4" /> : <UploadIcon />}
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

function UploadIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>;
}
