import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calendar, ArrowRight, Clock, Settings, AlertCircle } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TEACHING = [
  { day: 'Monday', subject: 'Artificial Intelligence', code: 'CS301', classroom: 'Room 101', time: '09:00 - 10:30', semester: 5, section: 'A' },
  { day: 'Monday', subject: 'Computer Networks', code: 'CS303', classroom: 'Room 103', time: '11:00 - 12:30', semester: 5, section: 'A' },
  { day: 'Tuesday', subject: 'Database Management Systems', code: 'CS302', classroom: 'Room 102', time: '09:00 - 10:30', semester: 5, section: 'B' },
  { day: 'Tuesday', subject: 'Operating Systems', code: 'CS304', classroom: 'Room 103', time: '11:00 - 12:30', semester: 5, section: 'A' },
  { day: 'Wednesday', subject: 'Software Engineering', code: 'CS305', classroom: 'Room 102', time: '09:00 - 10:30', semester: 5, section: 'B' },
  { day: 'Wednesday', subject: 'Artificial Intelligence', code: 'CS301', classroom: 'Room 101', time: '11:00 - 12:30', semester: 5, section: 'A' },
  { day: 'Thursday', subject: 'Computer Networks', code: 'CS303', classroom: 'Room 103', time: '09:00 - 10:30', semester: 5, section: 'A' },
  { day: 'Thursday', subject: 'Database Management Systems', code: 'CS302', classroom: 'Room 102', time: '11:00 - 12:30', semester: 5, section: 'B' },
  { day: 'Friday', subject: 'Software Engineering', code: 'CS305', classroom: 'Room 102', time: '09:00 - 10:30', semester: 5, section: 'B' },
];

export function FacultyTimetable() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Teaching Timetable</h1>
          <p className="text-ink-textMuted">Your weekly class schedule.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-4 bg-ink-card border border-ink-border rounded-xl">
          <Calendar className="w-6 h-6 text-brand-300" />
          <div>
            <p className="text-xs text-ink-textMuted">Total Teaching Hours</p>
            <p className="text-lg font-bold text-ink-text">{TEACHING.length * 1.5} hrs/week</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-ink-card border border-ink-border rounded-xl">
          <Clock className="w-6 h-6 text-brand-300" />
          <div>
            <p className="text-xs text-ink-textMuted">Assigned Subjects</p>
            <p className="text-lg font-bold text-ink-text">5 subjects</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-ink-card border border-ink-border rounded-xl">
          <Settings className="w-6 h-6 text-brand-300" />
          <div>
            <p className="text-xs text-ink-textMuted">Classrooms</p>
            <p className="text-lg font-bold text-ink-text">3 rooms</p>
          </div>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Weekly Schedule</h2>
          <p className="text-xs text-ink-textMuted">Monday to Friday</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Day</Th>
                  <Th>Subject</Th>
                  <Th className="text-center">Code</Th>
                  <Th className="text-center">Classroom</Th>
                  <Th className="text-center">Time</Th>
                  <Th className="text-center">Semester</Th>
                  <Th className="text-center">Section</Th>
                </tr>
              </thead>
              <Tbody>
                {TEACHING.map((t) => (
                  <Tr key={`${t.day}-${t.code}`} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{t.day}</Td>
                    <Td className="text-ink-text">{t.subject}</Td>
                    <Td className="text-center text-xs font-mono text-ink-textMuted">{t.code}</Td>
                    <Td className="text-center">{t.classroom}</Td>
                    <Td className="text-center text-xs font-mono text-brand-300">{t.time}</Td>
                    <Td className="text-center">{t.semester}</Td>
                    <Td className="text-center">{t.section}</Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 p-4 bg-ink-surface rounded-lg border border-ink-border">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <p className="text-sm font-medium text-ink-text">Scheduling conflicts</p>
            <p className="text-xs text-ink-textMuted mt-1">
              No scheduling conflicts detected for your assigned subjects this semester.
            </p>
          </div>
        </div>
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
