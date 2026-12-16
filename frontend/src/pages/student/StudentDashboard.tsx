import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Activity, Clock, Calendar, BookOpen, Bell, ArrowRight, Rocket, MapPin, Users } from 'lucide-react'
import { formatDate, computeAttendancePercentage } from '@/utils'
import { apiService } from '@/services'
import { cn } from '@/utils'
import { StatisticCard, ChartCard, EmptyState, LoadingSkeleton, StatusBadge, SearchBar } from '@/components/shared'
import { LineChart, Line, ResponsiveContainer, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Tooltip, Legend, XAxis, YAxis } from 'recharts'

const COLORS = ['#D8C3A5', '#BBA88F', '#A99BCB', '#35B779', '#E5A84B'];

export function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Mock subject-wise attendance for charts
  const subjectAttendance = [
    { name: 'AI', attended: 18, total: 20 },
    { name: 'DBMS', attended: 16, total: 20 },
    { name: 'Networks', attended: 14, total: 20 },
    { name: 'OS', attended: 19, total: 20 },
    { name: 'SE', attended: 12, total: 20 },
  ];

  const performanceTrend = [
    { name: 'IA-1', value: 72 },
    { name: 'IA-2', value: 78 },
    { name: 'IA-3', value: 85 },
    { name: 'IA-4', value: 81 },
    { name: 'IA-5', value: 88 },
  ];

  const upcomingEvents = [
    { id: 1, title: 'TechFest 2025 - AI Hackathon', date: 'Oct 15, 2025', status: 'registered', category: 'Technical' },
    { id: 2, title: 'Annual Cultural Night', date: 'Nov 5, 2025', status: 'open', category: 'Cultural' },
    { id: 3, title: 'Placement Drive - TechCorp', date: 'Oct 20, 2025', status: 'open', category: 'Placement' },
  ];

  const announcements = [
    { id: 1, title: 'Mid-semester examinations schedule released', time: '2 days ago', priority: 'high' },
    { id: 2, title: 'Guest lecture on Machine Learning', time: '5 days ago', priority: 'medium' },
    { id: 3, title: 'Library hours extended during exams', time: '1 week ago', priority: 'low' },
  ];

  const notifications = [
    { id: 1, title: 'Assignment submitted', time: '10m ago', read: false },
    { id: 2, title: 'Upcoming examination', time: '2h ago', read: false },
    { id: 3, title: 'New event posted', time: '5h ago', read: true },
  ];

  const todayTimetable = [
    { subject: 'Artificial Intelligence', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '09:00 - 10:30' },
    { subject: 'Database Management Systems', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '11:00 - 12:30' },
  ];

  useEffect(() => {
    apiService.reports.getDashboardStats().then((d: any) => {
      if (d.data) {
        setStats(d.data);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const overallPct = stats?.attendance_percentage ?? computeAttendancePercentage(76, 100);
  const avgMarks = stats?.average_marks ?? 78.5;

  const handleQuickAction = (label: string) => {
    const map: Record<string, string> = {
      'AI Study Assistant': '/student/ai-study',
      'View Attendance': '/student/attendance',
      'View Timetable': '/student/timetable',
      'Campus Events': '/student/events',
    };
    navigate(map[label] || '/student/dashboard');
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <LoadingSkeleton height={110} />
              <LoadingSkeleton height={110} />
              <LoadingSkeleton height={110} />
              <LoadingSkeleton height={110} />
            </div>
          ))}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <LoadingSkeleton height={300} />
            <LoadingSkeleton height={300} />
            <LoadingSkeleton height={300} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="text-2xl font-bold text-ink-text">Good morning, {user?.full_name}</h1>
            <p className="text-ink-textMuted">Here is your academic overview for today.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-textMuted">
            <Calendar className="w-4 h-4 mr-1" />
            {formatDate(new Date().toISOString())}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatisticCard title="Overall Attendance" value={overallPct} trend={{ value: 2, positive: overallPct >= 75 }} icon={Activity} />
          <StatisticCard title="Average Internal Marks" value={avgMarks} subtitle="out of 100" trend={{ value: 5, positive: true }} icon={BookOpen} />
          <StatisticCard title="Upcoming Assignments" value={stats?.upcoming_assignments ?? 3} subtitle="Pending submission" icon={Clock} />
          <StatisticCard title="Upcoming Examinations" value={stats?.upcoming_examinations ?? 2} subtitle="Next: Oct 15" icon={Calendar} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Overview */}
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-ink-text">Attendance Overview</h2>
                <p className="text-xs text-ink-textMuted">Subject-wise attendance percentage</p>
              </div>
              <Button size="sm" variant="brand-outline" onClick={() => navigate('/student/attendance')}>
                View Attendance
              </Button>
            </CardHeader>
            <CardBody className="p-0">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {subjectAttendance.map((s) => {
                    const pct = computeAttendancePercentage(s.attended, s.total);
                    const low = pct < 75;
                    return (
                      <div key={s.name} className="p-4 bg-ink-surface rounded-xl border border-ink-border">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-ink-text">{s.name}</span>
                          <Badge variant={low ? 'danger' : 'success'}>{pct}%</Badge>
                        </div>
                        <div className="w-full bg-ink-border h-2 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ${low ? 'bg-danger' : 'bg-brand-300'}`} style={{ width: `${pct}%` }} />
                        </div>
                        <p className="text-xs text-ink-textMuted mt-1">{s.attended}/{s.total} classes</p>
                      </div>
                    );
                  })}
                </div>
                {overallPct < 75 && (
                  <div className="p-4 bg-danger/10 border border-danger/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-danger mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-danger">Low attendance warning</p>
                        <p className="text-xs text-ink-textMuted mt-1">
                          Your overall attendance ({overallPct}%) is below 75%. You may not be eligible for examinations.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Academic Performance Chart */}
        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Performance Trend</h2>
              <p className="text-xs text-ink-textMuted">Internal assessment marks</p>
            </CardHeader>
            <CardBody>
              <ChartCard title="Internal Marks Trend">
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={performanceTrend}>
                    <defs>
                      <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D8C3A5" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#D8C3A5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#303238" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                    <YAxis axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1D2025', border: '1px solid #303238' }} />
                    <Legend />
                    <Line type="monotone" dataKey="value" stroke="#D8C3A5" strokeWidth={3} dot={{ fill: '#D8C3A5', strokeWidth: 2 }} fill="#D8C3A5" fillOpacity={0.1} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Today's Timetable */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Today's Timetable</h2>
              <p className="text-xs text-ink-textMuted">Classes scheduled for today</p>
            </div>
            <Link to="/student/timetable" className="text-xs text-brand-300 hover:underline">Full schedule</Link>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {todayTimetable.map((t, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div>
                    <p className="text-sm font-medium text-ink-text">{t.subject}</p>
                    <p className="text-xs text-ink-textMuted">{t.faculty} &bull; {t.classroom}</p>
                  </div>
                  <span className="text-xs font-mono text-brand-300">{t.time}</span>
                  <ArrowRight className="w-3 h-3 text-ink-textDim" />
                </div>
              ))}
              {todayTimetable.length === 0 && (
                <div className="text-center py-6 text-ink-textMuted text-sm">No classes scheduled for today</div>
              )}
            </div>
          </CardBody>
        </Card>

        {/* Upcoming Events */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Upcoming Events</h2>
              <p className="text-xs text-ink-textMuted">Campus events &amp; registrations</p>
            </div>
            <Link to="/student/events" className="text-xs text-brand-300 hover:underline">View all</Link>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {upcomingEvents.map((e) => (
                <div key={e.id} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-text truncate">{e.title}</p>
                    <p className="text-xs text-ink-textMuted">{e.date} &bull; {e.category}</p>
                  </div>
                  <StatusBadge status={e.status as any} />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Recent Announcements */}
        <Card className="card-hover">
          <CardHeader className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink-text">Recent Announcements</h2>
              <p className="text-xs text-ink-textMuted">Official notices</p>
            </div>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="flex items-start justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-text truncate">{a.title}</p>
                    <p className="text-xs text-ink-textMuted">{a.time}</p>
                  </div>
                  <Badge variant={a.priority === 'high' ? 'danger' : a.priority === 'medium' ? 'warning' : 'brand'}>{a.priority}</Badge>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Quick Access</h2>
            <p className="text-xs text-ink-textMuted">Jump to frequently used features</p>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {['AI Study Assistant', 'View Attendance', 'View Timetable', 'Campus Events'].map((label) => (
                <Button
                  key={label}
                  variant="ghost"
                  onClick={() => handleQuickAction(label)}
                  className="w-full justify-start text-ink-text hover:bg-ink-surface hover:text-brand-300 flex items-center gap-2"
                >
                  {label === 'AI Study Assistant' ? <Rocket className="w-4 h-4" /> : label === 'View Attendance' ? <Activity className="w-4 h-4" /> : label === 'View Timetable' ? <Calendar className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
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
