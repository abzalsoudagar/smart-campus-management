import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Activity, ArrowRight, Clock, Calendar, Save } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const SUBJECTS = [
  { id: 1, name: 'Artificial Intelligence', code: 'CS301' },
  { id: 2, name: 'Database Management Systems', code: 'CS302' },
  { id: 3, name: 'Computer Networks', code: 'CS303' },
];

const STUDENTS = [
  { id: 1, name: 'Arjun Rao', usn: 'GMU22CS001', status: 'present' as const },
  { id: 2, name: 'Sneha Reddy', usn: 'GMU22CS002', status: 'present' as const },
  { id: 3, name: 'Rohan Verma', usn: 'GMU22CS003', status: 'absent' as const },
  { id: 4, name: 'Ananya Nair', usn: 'GMU22CS004', status: 'present' as const },
];

export function FacultyAttendance() {
  const [subject, setSubject] = useState(SUBJECTS[0].id);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [semester, setSemester] = useState('5');
  const [attendance, setAttendance] = useState(STUDENTS.reduce((acc, s) => ({ ...acc, [s.id]: s.status }), {} as Record<number, string>));
  const [saving, setSaving] = useState(false);

  const handleBulk = (status: string) => {
    const next = { ...attendance };
    STUDENTS.forEach((s) => { next[s.id] = status as any; });
    setAttendance(next);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const records = STUDENTS.map((s) => ({
        student_id: s.id,
        subject_id: Number(subject),
        date,
        status: attendance[s.id] as any,
      }));
      await mockService.createBulkAttendance(records);
      toast.success('Attendance saved successfully');
    } finally {
      setSaving(false);
    }
  };

  const presentCount = Object.values(attendance).filter((s) => s === 'present').length;
  const pct = STUDENTS.length ? Math.round((presentCount / STUDENTS.length) * 100) : 0;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Attendance Management</h1>
          <p className="text-ink-textMuted">Mark and manage class attendance.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="text-xs text-ink-textMuted block mb-2">Subject</label>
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
        <div>
          <label className="text-xs text-ink-textMuted block mb-2">Semester</label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          >
            {[1,2,3,4,5,6,7,8].map((s) => <option key={s} value={String(s)}>Semester {s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-ink-textMuted block mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          />
        </div>
        <div className="flex items-end">
          <div className="text-right">
            <p className="text-xs text-ink-textMuted">Marked</p>
            <p className="text-sm font-bold text-brand-300">{presentCount}/{STUDENTS.length}</p>
          </div>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-ink-text">Student Attendance</h2>
            <p className="text-xs text-ink-textMuted">Mark present or absent for each student</p>
          </div>
          <div className="flex gap-2 text-xs">
            <Button variant="ghost" size="sm" onClick={() => handleBulk('present')}>Mark All Present</Button>
            <Button variant="ghost" size="sm" onClick={() => handleBulk('absent')}>Mark All Absent</Button>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Student</Th>
                  <Th className="text-center">USN</Th>
                  <Th className="text-center">Status</Th>
                </tr>
              </thead>
              <Tbody>
                {STUDENTS.map((s) => (
                  <Tr key={s.id} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{s.name}</Td>
                    <Td className="text-center text-xs font-mono text-ink-textMuted">{s.usn}</Td>
                    <Td className="text-center">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => setAttendance({ ...attendance, [s.id]: 'present' })}
                          className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', attendance[s.id] === 'present' ? 'bg-success text-white' : 'text-ink-textMuted hover:bg-ink-surface')}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => setAttendance({ ...attendance, [s.id]: 'absent' })}
                          className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', attendance[s.id] === 'absent' ? 'bg-danger text-white' : 'text-ink-textMuted hover:bg-ink-surface')}
                        >
                          Absent
                        </button>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
        <CardFooter className="flex justify-between items-center">
          <div className="text-xs text-ink-textMuted">
            Overall: <span className="font-medium text-ink-text">{pct}%</span>
          </div>
          <Button variant="brand" onClick={handleSave} disabled={saving} className="flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Attendance
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 text-brand-300 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink-text">Attendance percentage is calculated automatically</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  Attendance % = (Classes Attended / Total Classes) ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â 100. Students below 75% are flagged for review.
                </p>
              </div>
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
