import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight, ArrowDownRight } from 'lucide-react'
import { cn } from '@/utils'

const DEPT_PERF = [
  { department: 'CSE', avg: 78, subjects: 15, below60: 3 },
  { department: 'ECE', avg: 72, subjects: 14, below60: 5 },
  { department: 'EEE', avg: 69, subjects: 12, below60: 7 },
  { department: 'Mechanical', avg: 75, subjects: 13, below60: 2 },
  { department: 'Civil', avg: 71, subjects: 11, below60: 4 },
];

const TREND = [
  { name: 'Sem 1', value: 72 },
  { name: 'Sem 2', value: 74 },
  { name: 'Sem 3', value: 76 },
  { name: 'Sem 4', value: 73 },
  { name: 'Sem 5', value: 78 },
];

export function AdminPerformance() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Performance Analytics</h1>
          <p className="text-ink-textMuted">Monitor academic performance across departments and subjects.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">University Avg.</p>
          <p className="text-2xl font-bold text-brand-300">74.2%</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Students Below 60%</p>
          <p className="text-2xl font-bold text-ink-text">21</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Departments</p>
          <p className="text-2xl font-bold text-ink-text">6</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Active Courses</p>
          <p className="text-2xl font-bold text-ink-text">18</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Department-wise Performance</h2>
              <p className="text-xs text-ink-textMuted">Average marks per department</p>
            </CardHeader>
            <CardBody className="p-0">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <Th>Department</Th>
                      <Th className="text-center">Avg. Marks</Th>
                      <Th className="text-center">Subjects</Th>
                      <Th className="text-center">Below 60%</Th>
                      <Th className="text-center">Trend</Th>
                    </tr>
                  </thead>
                  <Tbody>
                    {DEPT_PERF.map((d) => (
                      <Tr key={d.department}>
                        <Td className="font-medium text-ink-text">{d.department}</Td>
                        <Td className="text-center font-bold">{d.avg}</Td>
                        <Td className="text-center">{d.subjects}</Td>
                        <Td className="text-center"><Badge variant={d.below60 > 4 ? 'danger' : 'brand'}>{d.below60}</Badge></Td>
                        <Td className="text-center"><ArrowDownRight className="w-4 h-4 text-ink-textMuted" /></Td>
                      </Tr>
                    ))}
                  </Tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Performance Trend</h2>
              <p className="text-xs text-ink-textMuted">Semester comparison</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="h-64 flex items-end gap-2">
                {TREND.map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-full bg-ink-border rounded-t-xl" style={{ height: `${(d.value / 100) * 200}px` }} />
                    <span className="text-xs text-ink-textMuted">{d.name}</span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <div className="mt-6 p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-start gap-2">
              <ArrowDownRight className="w-5 h-5 text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning">AI-generated insight</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  EEE department shows declining performance. Consider faculty review and remedial classes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6 text-center">
            <p className="text-sm text-ink-textMuted">Generate detailed performance reports with PDF/CSV export.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="brand-outline" size="sm">Export CSV</Button>
              <Button variant="brand-outline" size="sm">Export PDF</Button>
            </div>
          </CardBody>
        </Card>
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
