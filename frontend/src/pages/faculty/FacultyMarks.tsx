import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { BookOpen, ArrowRight, Upload, Download, AlertTriangle } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const SUBJECTS = [
  { id: 1, name: 'Artificial Intelligence', code: 'CS301' },
  { id: 2, name: 'Database Management Systems', code: 'CS302' },
  { id: 3, name: 'Computer Networks', code: 'CS303' },
];

const MARKS = [
  { id: 1, student: 'Arjun Rao', usn: 'GMU22CS001', exam: 'Internal 1', obtained: 38, max: 50 },
  { id: 2, student: 'Sneha Reddy', usn: 'GMU22CS002', exam: 'Internal 1', obtained: 42, max: 50 },
  { id: 3, student: 'Rohan Verma', usn: 'GMU22CS003', exam: 'Internal 1', obtained: 35, max: 50 },
  { id: 4, student: 'Ananya Nair', usn: 'GMU22CS004', exam: 'Internal 1', obtained: 40, max: 50 },
];

export function FacultyMarks() {
  const [subject, setSubject] = useState(SUBJECTS[0].id);
  const [examType, setExamType] = useState('internal');

  const avg = MARKS.reduce((a, m) => a + (m.obtained / m.max) * 100, 0) / MARKS.length;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Marks Management</h1>
          <p className="text-ink-textMuted">Enter and manage internal assessment marks.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex-1 max-w-md">
          <select
            value={String(subject)}
            onChange={(e) => setSubject(Number(e.target.value))}
            className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
            ))}
          </select>
        </div>
        <div className="flex-1 max-w-md">
          <select
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          >
            <option value="internal">Internal Assessment</option>
            <option value="external">External Examination</option>
            <option value="assignment">Assignment</option>
            <option value="quiz">Quiz</option>
          </select>
        </div>
        <div className="flex-1 max-w-xs">
          <Button variant="ghost" size="sm" className="w-full"><Download className="w-4 h-4 mr-1" /> Download Template</Button>
        </div>
        <div className="flex-1 max-w-xs">
          <Button variant="brand-outline" size="sm" className="w-full" onClick={() => toast.success('CSV upload simulated')}>
            <Upload className="w-4 h-4 mr-1" /> Upload CSV
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-ink-textMuted">Class Average</span>
          <span className="text-lg font-bold text-brand-300">{avg.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-ink-border h-2 rounded-full overflow-hidden">
          <div className="h-full bg-brand-300 rounded-full" style={{ width: `${Math.round(avg)}%` }} />
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Enter Marks</h2>
          <p className="text-xs text-ink-textMuted">Marks out of 50</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Student</Th>
                  <Th className="text-center">USN</Th>
                  <Th className="text-center">Marks Obtained</Th>
                  <Th className="text-center">Max Marks</Th>
                  <Th className="text-center">Percentage</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {MARKS.map((m) => {
                  const pct = Math.round((m.obtained / m.max) * 100);
                  return (
                    <Tr key={m.id} className="hover:bg-ink-surface/30 transition-colors">
                      <Td className="font-medium text-ink-text">{m.student}</Td>
                      <Td className="text-center text-xs font-mono text-ink-textMuted">{m.usn}</Td>
                      <Td className="text-center">
                        <input
                          type="number"
                          defaultValue={m.obtained}
                          className="w-16 px-2 py-1.5 bg-ink-card border border-ink-border rounded-lg text-sm text-center text-ink-text focus:outline-none focus:border-brand-500"
                        />
                      </Td>
                      <Td className="text-center">{m.max}</Td>
                      <Td className="text-center"><Badge variant={pct < 60 ? 'danger' : 'success'}>{pct}%</Badge></Td>
                      <Td className="text-right">
                        <Button size="sm" variant="ghost" onClick={() => toast.success('Marks updated')}>Save</Button>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 p-4 bg-warning/5 border border-warning/20 rounded-lg">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
          <div>
            <p className="text-sm font-medium text-warning">Rohan Verma scored below 60%</p>
            <p className="text-xs text-ink-textMuted mt-1">Consider recommending academic support for this student.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}


