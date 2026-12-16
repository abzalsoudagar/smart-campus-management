import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Activity, ArrowRight, Download } from 'lucide-react'
import { cn } from '@/utils'

const DEPT_ATTENDANCE = [
  { department: 'CSE', classes: 120, attended: 104, pct: 87 },
  { department: 'ECE', classes: 95, attended: 78, pct: 82 },
  { department: 'EEE', classes: 78, attended: 62, pct: 79 },
  { department: 'Mechanical', classes: 65, attended: 58, pct: 89 },
  { department: 'Civil', classes: 55, attended: 42, pct: 76 },
];

const LOW_ATTENDANCE = [
  { name: 'Rohan Verma', usn: 'GMU22CS003', department: 'CSE', pct: 68 },
  { name: 'Karthik S', usn: 'GMU22CS005', department: 'CSE', pct: 72 },
  { name: 'Lakshmi P', usn: 'GMU22EE012', department: 'EEE', pct: 70 },
];

export function AdminAttendance() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Attendance Administration</h1>
          <p className="text-ink-textMuted">Monitor university-wide attendance and identify at-risk students.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Avg. Attendance</p>
          <p className="text-2xl font-bold text-brand-300">82%</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Low Attendance (&lt;75%)</p>
          <p className="text-2xl font-bold text-ink-text">3</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Departments Monitored</p>
          <p className="text-2xl font-bold text-ink-text">6</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Faculty Submissions</p>
          <p className="text-2xl font-bold text-ink-text">94%</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Department-wise Attendance</h2>
          <p className="text-xs text-ink-textMuted">Classes held vs attended</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Department</Th>
                  <Th className="text-center">Classes</Th>
                  <Th className="text-center">Attended</Th>
                  <Th className="text-center">Percentage</Th>
                  <Th className="text-center">Status</Th>
                </tr>
              </thead>
              <Tbody>
                {DEPT_ATTENDANCE.map((d) => (
                  <Tr key={d.department}>
                    <Td className="font-medium text-ink-text">{d.department}</Td>
                    <Td className="text-center">{d.classes}</Td>
                    <Td className="text-center">{d.attended}</Td>
                    <Td className="text-center"><Badge variant={d.pct < 75 ? 'danger' : 'success'}>{d.pct}%</Badge></Td>
                    <Td className="text-center"><Badge variant={d.pct < 75 ? 'warning' : 'brand'}>{d.pct < 75 ? 'Below 75%' : 'Good'}</Badge></Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Low Attendance Students</h2>
            <p className="text-xs text-ink-textMuted">Below 75% threshold - requires intervention</p>
          </CardHeader>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <Th>Student</Th>
                    <Th className="text-center">USN</Th>
                    <Th className="text-center">Department</Th>
                    <Th className="text-center">Attendance</Th>
                    <Th className="text-right">Action</Th>
                  </tr>
                </thead>
                <Tbody>
                  {LOW_ATTENDANCE.map((s) => (
                    <Tr key={s.usn}>
                      <Td className="font-medium text-ink-text">{s.name}</Td>
                      <Td className="text-center text-xs font-mono text-ink-textMuted">{s.usn}</Td>
                      <Td className="text-center">{s.department}</Td>
                      <Td className="text-center"><Badge variant="danger">{s.pct}%</Badge></Td>
                      <Td className="text-right">
                        <Button size="sm" variant="brand-outline" onClick={() => {}}>Notify</Button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 p-6 bg-ink-card border border-ink-border rounded-xl text-center">
        <div className="flex items-center justify-center gap-2">
          <Download className="w-5 h-5 text-brand-300" />
          <span className="text-sm text-ink-textMuted">Generate Attendance Report</span>
        </div>
        <p className="text-xs text-ink-textMuted mt-2">Export department-wise attendance to CSV or PDF.</p>
        <Button variant="brand" className="mt-4">Export Report</Button>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
