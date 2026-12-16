import { Th } from '@/components/ui/Table'
import * as React from 'react';
import { useState } from 'react'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Calendar, Clock, AlertCircle } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TIMETABLE = [
  { day: 'Monday', subject: 'Artificial Intelligence', code: 'CS301', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '09:00 - 10:30', type: 'Lecture' },
  { day: 'Monday', subject: 'Database Management Systems', code: 'CS302', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '11:00 - 12:30', type: 'Lecture' },
  { day: 'Monday', subject: 'Computer Networks Lab', code: 'CS303L', faculty: 'Dr. Anita Sharma', classroom: 'Lab 3', time: '14:00 - 16:00', type: 'Lab' },
  { day: 'Tuesday', subject: 'Computer Networks', code: 'CS303', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '09:00 - 10:30', type: 'Lecture' },
  { day: 'Tuesday', subject: 'Operating Systems', code: 'CS304', faculty: 'Prof. K. Rao', classroom: 'Room 103', time: '11:00 - 12:30', type: 'Lecture' },
  { day: 'Tuesday', subject: 'Software Engineering', code: 'CS305', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '14:00 - 15:30', type: 'Lecture' },
  { day: 'Wednesday', subject: 'Software Engineering', code: 'CS305', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '09:00 - 10:30', type: 'Lecture' },
  { day: 'Wednesday', subject: 'Artificial Intelligence', code: 'CS301', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '11:00 - 12:30', type: 'Lecture' },
  { day: 'Wednesday', subject: 'OS Lab', code: 'CS304L', faculty: 'Prof. K. Rao', classroom: 'Lab 2', time: '14:00 - 16:00', type: 'Lab' },
  { day: 'Thursday', subject: 'Database Management Systems', code: 'CS302', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '09:00 - 10:30', type: 'Lecture' },
  { day: 'Thursday', subject: 'Artificial Intelligence', code: 'CS301', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '11:00 - 12:30', type: 'Lecture' },
  { day: 'Thursday', subject: 'DBMS Lab', code: 'CS302L', faculty: 'Prof. K. Rao', classroom: 'Lab 1', time: '14:00 - 16:00', type: 'Lab' },
  { day: 'Friday', subject: 'Operating Systems', code: 'CS304', faculty: 'Prof. K. Rao', classroom: 'Room 103', time: '09:00 - 10:30', type: 'Lecture' },
  { day: 'Friday', subject: 'Database Management Systems', code: 'CS302', faculty: 'Prof. K. Rao', classroom: 'Room 102', time: '11:00 - 12:30', type: 'Lecture' },
  { day: 'Friday', subject: 'Mentoring Session', code: 'CS300', faculty: 'Dr. Anita Sharma', classroom: 'Room 101', time: '14:00 - 15:00', type: 'Mentoring' },
];

const EXAMS = [
  { subject: 'Artificial Intelligence', code: 'CS301', date: 'Oct 15, 2025', time: '09:00 AM', venue: 'Hall A' },
  { subject: 'Database Management Systems', code: 'CS302', date: 'Oct 17, 2025', time: '09:00 AM', venue: 'Hall A' },
  { subject: 'Computer Networks', code: 'CS303', date: 'Oct 20, 2025', time: '02:00 PM', venue: 'Hall B' },
  { subject: 'Operating Systems', code: 'CS304', date: 'Oct 22, 2025', time: '09:00 AM', venue: 'Hall A' },
  { subject: 'Software Engineering', code: 'CS305', date: 'Oct 24, 2025', time: '09:00 AM', venue: 'Hall B' },
];

export function StudentTimetable() {
  const [view, setView] = useState<'weekly' | 'exams'>('weekly');

  const dayClasses = (day: string) => TIMETABLE.filter((t) => t.day === day);

  const typeColor = (t: string) => {
    switch (t) {
      case 'Lecture': return 'bg-brand-500/10 text-brand-300 border-brand-500/20';
      case 'Lab': return 'bg-success/10 text-success border-success/20';
      case 'Mentoring': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-ink-surface text-ink-textMuted border-ink-border';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Timetable</h1>
          <p className="text-ink-textMuted">Your weekly class schedule and examination dates.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={view === 'weekly' ? 'brand' : 'ghost'} size="sm" onClick={() => setView('weekly')}>
            <Calendar className="w-4 h-4 mr-1" /> Weekly
          </Button>
          <Button variant={view === 'exams' ? 'brand' : 'ghost'} size="sm" onClick={() => setView('exams')}>
            <Clock className="w-4 h-4 mr-1" /> Examinations
          </Button>
        </div>
      </div>

      {view === 'weekly' ? (
        <>
          <div className="mb-6 grid grid-cols-7 gap-1">
            <div className="bg-ink-surface rounded-lg p-2 text-center">
              <p className="text-xs font-medium text-ink-textMuted">Time</p>
            </div>
            {DAYS.map((day) => (
              <div key={day} className="bg-ink-card border border-ink-border rounded-lg p-2 text-center">
                <p className="text-xs font-semibold text-ink-text">{day.slice(0, 3)}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 h-[500px]">
            <div className="bg-ink-surface rounded-lg border border-ink-border">
              <div className="flex flex-col justify-around h-full p-1 text-xs text-ink-textMuted">
                <span>09:00</span><span>11:00</span><span>14:00</span>
              </div>
            </div>
            {DAYS.map((day) => (
              <div key={day} className="bg-ink-card border border-ink-border rounded-lg overflow-hidden relative">
                {dayClasses(day).map((cls, i) => (
                  <div
                    key={i}
                    className={cn(
                      'absolute left-0 right-0 p-2 text-xs border rounded-lg border-opacity-50 shadow-sm',
                      typeColor(cls.type),
                      cls.time.startsWith('09:00') ? 'top-1/12' : cls.time.startsWith('11:00') ? 'top-4/12' : 'top-7/12',
                      cls.time.includes('14:00') || cls.time.includes('15:00') ? 'top-7/12' : '',
                      cls.time.endsWith('16:00') || cls.time.endsWith('15:00') || cls.time.endsWith('15:30') ? 'h-[28%]' : 'h-[22%]',
                    )}
                  >
                    <div className="font-medium text-ink-text leading-tight">{cls.subject}</div>
                    <div className="text-[10px] text-ink-textMuted">{cls.code}</div>
                    <div className="text-[10px] text-brand-300">{cls.classroom}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2 text-xs text-ink-textMuted">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-300/10 border border-brand-500/20" /> Lecture</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-success/10 border border-success/20" /> Lab</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-accent/10 border border-accent/20" /> Mentoring</span>
          </div>
        </>
      ) : (
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Examination Schedule</h2>
            <p className="text-xs text-ink-textMuted">End-semester examination dates</p>
          </CardHeader>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <Th>Subject</Th>
                    <Th className="text-center">Code</Th>
                    <Th className="text-center">Date</Th>
                    <Th className="text-center">Time</Th>
                    <Th className="text-center">Venue</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-border">
                  {EXAMS.map((e) => (
                    <tr key={e.code}>
                      <td className="px-4 py-3 font-medium text-ink-text">{e.subject}</td>
                      <td className="px-4 py-3 text-center text-xs font-mono text-ink-textMuted">{e.code}</td>
                      <td className="px-4 py-3 text-center">{e.date}</td>
                      <td className="px-4 py-3 text-center">{e.time}</td>
                      <td className="px-4 py-3 text-center">{e.venue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}

      <div className="mt-8">
        <Card className="card-hover">
          <CardBody className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning">Timetable changes</p>
                <p className="text-xs text-ink-textMuted mt-1">
                  Classrooms and timings are subject to change. Please check the notice board regularly for updates.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


