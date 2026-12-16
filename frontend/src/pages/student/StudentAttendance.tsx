import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import { StatisticCard, EmptyState, LoadingSkeleton } from '@/components/shared'
import { Activity, Clock, Calendar, Plus, Search, Download } from 'lucide-react'
import { formatDate, computeAttendancePercentage, classesNeededForTarget, formatNumber } from '@/utils'
import { mockService } from '@/services'
import { cn } from '@/utils'

const MONTHLY = [
  { month: 'Sep', attended: 18, total: 20 },
  { month: 'Aug', attended: 20, total: 22 },
  { month: 'Jul', attended: 16, total: 20 },
  { month: 'Jun', attended: 14, total: 18 },
];

const SUBJECT_ATTENDANCE = [
  { subject: 'Artificial Intelligence', code: 'CS301', attended: 36, total: 40 },
  { subject: 'Database Management Systems', code: 'CS302', attended: 38, total: 42 },
  { subject: 'Computer Networks', code: 'CS303', attended: 28, total: 40 },
  { subject: 'Operating Systems', code: 'CS304', attended: 39, total: 40 },
  { subject: 'Software Engineering', code: 'CS305', attended: 24, total: 30 },
];

export function StudentAttendance() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [calc, setCalc] = useState({
    attended: 0,
    total: 0,
    target: 75,
  });
  const [result, setResult] = useState<{ classesNeeded: number; newTotal: number; newAttended: number; newPct: number } | null>(null);

  useEffect(() => {
    mockService.getDashboardStats('student').then(() => setLoading(false));
  }, []);

  const overallAttended = SUBJECT_ATTENDANCE.reduce((a, s) => a + s.attended, 0);
  const overallTotal = SUBJECT_ATTENDANCE.reduce((a, s) => a + s.total, 0);
  const overallPct = computeAttendancePercentage(overallAttended, overallTotal);

  const handleCalculate = () => {
    const r = classesNeededForTarget(calc.attended, calc.total, calc.target);
    const newPct = computeAttendancePercentage(r.newAttended, r.newTotal);
    setResult({ ...r, newPct });
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <LoadingSkeleton height={300} />
        <LoadingSkeleton height={340} />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Attendance Management</h1>
          <p className="text-ink-textMuted">Track your class attendance across all subjects.</p>
        </div>
        <Link to="/student/attendance">
          <Button variant="ghost" size="sm"><Download className="w-4 h-4 mr-2" /> Export Report</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatisticCard title="Overall Attendance" value={overallPct} trend={{ value: 0, positive: true }} icon={Activity} />
        <StatisticCard title="Classes Attended" value={overallAttended} subtitle="Classes attended" icon={Clock} />
        <StatisticCard title="Total Classes" value={overallTotal} subtitle="Total classes" icon={Calendar} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject-wise attendance */}
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-ink-text">Subject-wise Attendance</h2>
                <p className="text-xs text-ink-textMuted">Present vs total classes per subject</p>
              </div>
            </CardHeader>
            <CardBody className="p-0">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <Th>Subject</Th>
                      <Th className="text-center">Code</Th>
                      <Th className="text-center">Attended</Th>
                      <Th className="text-center">Total</Th>
                      <Th className="text-center">Percentage</Th>
                      <Th className="text-center">Status</Th>
                    </tr>
                  </thead>
                  <Tbody>
                    {SUBJECT_ATTENDANCE.map((s) => {
                      const pct = computeAttendancePercentage(s.attended, s.total);
                      const low = pct < 75;
                      return (
                        <Tr key={s.code} className={cn('hover:bg-ink-surface/30 transition-colors', low ? 'border-l-2 border-danger' : '')}>
                          <Td className="font-medium text-ink-text">{s.subject}</Td>
                          <Td className="text-center text-xs font-mono text-ink-textMuted">{s.code}</Td>
                          <Td className="text-center">{s.attended}</Td>
                          <Td className="text-center">{s.total}</Td>
                          <Td className="text-center"><Badge variant={low ? 'danger' : 'success'}>{pct}%</Badge></Td>
                          <Td className="text-center"><StatusBadge status={low ? 'absent' : 'present'} /></Td>
                        </Tr>
                      );
                    })}
                  </Tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Monthly chart + calculator */}
        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Monthly Attendance</h2>
              <p className="text-xs text-ink-textMuted">Classes attended per month</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="h-64 flex items-end gap-2">
                {MONTHLY.map((m) => {
                  const pct = computeAttendancePercentage(m.attended, m.total);
                  const h = Math.max(20, (pct / 100) * 200);
                  return (
                    <div key={m.month} className="flex flex-col items-center gap-2">
                      <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${h}px` }} />
                      <span className="text-xs text-ink-textMuted">{m.month}</span>
                      <span className="text-xs font-medium text-brand-300">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          {/* Attendance Calculator */}
          <Card className="card-hover mt-6">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Attendance Calculator</h2>
              <p className="text-xs text-ink-textMuted">Classes needed to reach target</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-ink-textMuted block mb-1">Classes Attended</label>
                    <input type="number" className="w-full px-3 py-2 bg-ink-border border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500" onChange={(e) => setCalc({ ...calc, attended: Number(e.target.value) || 0 })} defaultValue={calc.attended} />
                  </div>
                  <div>
                    <label className="text-xs text-ink-textMuted block mb-1">Total Classes</label>
                    <input type="number" className="w-full px-3 py-2 bg-ink-border border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500" onChange={(e) => setCalc({ ...calc, total: Number(e.target.value) || 0 })} defaultValue={calc.total} />
                  </div>
                  <div>
                    <label className="text-xs text-ink-textMuted block mb-1">Target %</label>
                    <input type="number" className="w-full px-3 py-2 bg-ink-border border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500" onChange={(e) => setCalc({ ...calc, target: Number(e.target.value) || 75 })} defaultValue={calc.target} />
                  </div>
                </div>
                <Button variant="brand" className="w-full" onClick={handleCalculate}>
                  <Plus className="w-4 h-4 mr-2" /> Calculate
                </Button>
                {result && (
                  <div className="p-4 bg-brand-500/10 border border-brand-500/20 rounded-lg">
                    <p className="text-xs text-ink-textMuted mb-1">Result</p>
                    <p className="text-sm font-bold text-ink-text">Attend <span className="text-brand-300">{result.classesNeeded}</span> more consecutive classes</p>
                    <p className="text-xs text-ink-textMuted mt-1">
                      New total: {result.newTotal} classes &bull; New attendance: {result.newPct}%
                    </p>
                    <p className="text-xs text-ink-textMuted mt-1">
                      Formula: Attendance % = (Classes Attended / Total Classes) ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â 100
                    </p>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: 'present' | 'absent' }) {
  return (
    <Badge variant={status === 'present' ? 'success' : 'danger'}>{status === 'present' ? 'Good' : 'Low'}</Badge>
  );
}
