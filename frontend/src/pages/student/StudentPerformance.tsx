import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import { StatisticCard, EmptyState, LoadingSkeleton } from '@/components/shared'
import { BarChart, Bar, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Tooltip, Legend, XAxis, YAxis } from 'recharts'
import { BookOpen, Download, ArrowRight, AlertCircle, Search } from 'lucide-react'
import { formatNumber } from '@/utils'
import { mockService } from '@/services'
import { cn } from '@/utils'

const COLORS = ['#D8C3A5', '#BBA88F', '#A99BCB', '#35B779', '#E5A84B'];

const MARKS = [
  { subject: 'Artificial Intelligence', code: 'CS301', exam: 'Internal 1', obtained: 38, max: 50, date: 'Sep 15', status: 'Published' },
  { subject: 'Database Management Systems', code: 'CS302', exam: 'Internal 1', obtained: 42, max: 50, date: 'Sep 18', status: 'Published' },
  { subject: 'Computer Networks', code: 'CS303', exam: 'Internal 1', obtained: 35, max: 50, date: 'Sep 20', status: 'Published' },
  { subject: 'Operating Systems', code: 'CS304', exam: 'Internal 1', obtained: 40, max: 50, date: 'Sep 22', status: 'Published' },
  { subject: 'Software Engineering', code: 'CS305', exam: 'Internal 1', obtained: 33, max: 50, date: 'Sep 25', status: 'Published' },
];

export function StudentPerformance() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [marks, setMarks] = useState(MARKS);

  useEffect(() => {
    mockService.getDashboardStats('student').then(() => setLoading(false));
  }, []);

  const avg = marks.reduce((a, m) => a + (m.obtained / m.max) * 100, 0) / marks.length;
  const totalObtained = marks.reduce((a, m) => a + m.obtained, 0);
  const totalMax = marks.reduce((a, m) => a + m.max, 0);
  const below50 = marks.filter((m) => (m.obtained / m.max) * 100 < 60).length;

  const subjectData = marks.map((m) => ({
    name: m.subject.length > 18 ? m.subject.slice(0, 15) + '...' : m.subject,
    value: Math.round((m.obtained / m.max) * 100),
  }));

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LoadingSkeleton height={300} />
          <LoadingSkeleton height={300} />
        </div>
        <LoadingSkeleton height={260} />
      </div>
    );
  }

  const activeSubject = searchParams.get('subject');

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Academic Performance</h1>
          <p className="text-ink-textMuted">Subject-wise internal marks and performance trends.</p>
        </div>
        <Link to="/student/academics">
          <Button variant="ghost" size="sm"><ArrowRight className="w-4 h-4 mr-2" /> Back to Academics</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatisticCard title="Average Score" value={avg.toFixed(1)} subtitle="out of 100" icon={BookOpen} />
        <StatisticCard title="Total Marks" value={`${totalObtained}/${totalMax}`} icon={BookOpen} />
        <StatisticCard title="Subjects Passed" value={subjectsPassed()} subtitle="Subjects passed" icon={BookOpen} />
        <StatisticCard title="Needs Attention" value={below50} trend={{ value: 0, positive: false }} icon={AlertCircle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-ink-text">Subject-wise Marks</h2>
                <p className="text-xs text-ink-textMuted">Internal assessment percentage per subject</p>
              </div>
            </CardHeader>
            <CardBody className="p-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={subjectData}>
                    <defs>
                      <linearGradient id="colorMarks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D8C3A5" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#D8C3A5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#303238" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                    <YAxis axisLine={false} tick={{ fill: '#A6A6A6', fontSize: 11 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1D2025', border: '1px solid #303238' }} />
                    <Legend />
                    <Bar dataKey="value" fill="#D8C3A5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Marks Distribution</h2>
              <p className="text-xs text-ink-textMuted">Performance spread</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={marks.map((m) => ({ name: m.subject, value: (m.obtained / m.max) * 100 }))}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      labelLine={false}
                    >
                      {marks.map((_, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <Card className="card-hover mt-6">
        <CardHeader className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-ink-text">Marks History</h2>
            <p className="text-xs text-ink-textMuted">Internal examination results</p>
          </div>
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-ink-textMuted" />
            <input
              className="w-full pl-9 pr-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
              placeholder="Search subject or exam..."
            />
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Subject</Th>
                  <Th className="text-center">Code</Th>
                  <Th className="text-center">Exam</Th>
                  <Th className="text-center">Obtained</Th>
                  <Th className="text-center">Max</Th>
                  <Th className="text-center">Percentage</Th>
                  <Th className="text-center">Date</Th>
                  <Th className="text-center">Status</Th>
                </tr>
              </thead>
              <Tbody>
                {marks.map((m) => {
                  const pct = Math.round((m.obtained / m.max) * 100);
                  const low = pct < 60;
                  return (
                    <Tr key={`${m.subject}-${m.exam}`} className={cn('hover:bg-ink-surface/30 transition-colors', low ? 'border-l-2 border-danger' : '')}>
                      <Td className="font-medium text-ink-text">{m.subject}</Td>
                      <Td className="text-center text-xs font-mono text-ink-textMuted">{m.code}</Td>
                      <Td className="text-center text-ink-textMuted">{m.exam}</Td>
                      <Td className="text-center font-medium">{m.obtained}</Td>
                      <Td className="text-center">{m.max}</Td>
                      <Td className="text-center"><Badge variant={low ? 'danger' : 'success'}>{pct}%</Badge></Td>
                      <Td className="text-center text-xs text-ink-textMuted">{m.date}</Td>
                      <Td className="text-center"><Badge variant="brand">{m.status}</Badge></Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {below50 > 0 && (
        <Card className="card-hover mt-6">
          <CardBody className="p-6 bg-warning/5 border border-warning/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning">Weak subject indicator</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  You have <b>{below50}</b> subject(s) below 60%. Consider reaching out to your faculty for academic support.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}

function subjectsPassed() {
  return MARKS.filter((m) => (m.obtained / m.max) * 100 >= 60).length;
}
