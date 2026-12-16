import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Calendar, ArrowRight, Users, Mail, Clock } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const EVENTS = [
  { id: 1, title: 'Guest Lecture on ML', date: 'Oct 20, 2025', venue: 'Seminar Hall', audience: 'CSE Students', status: 'upcoming' as const },
  { id: 2, title: 'Parent-Teacher Meeting', date: 'Oct 25, 2025', venue: 'Room 201', audience: 'All Students', status: 'upcoming' as const },
  { id: 3, title: 'Project Demo Day', date: 'Nov 1, 2025', venue: 'Open Air Theater', audience: 'Final Year', status: 'upcoming' as const },
];

export function FacultyEvents() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!title || !date || !venue) return;
    setCreating(true);
    try {
      await mockService.createEvent({ title, event_date: date, venue, start_time: '09:00' });
      toast.success('Event created');
      setTitle(''); setDate(''); setVenue('');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Events &amp; Announcements</h1>
          <p className="text-ink-textMuted">Create department events and notify students.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Create Event</h2>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); handleCreate(); }} className="space-y-4">
                <div>
                  <label className="label">Event Title</label>
                  <Input {...{ value: title, onChange: (e) => setTitle(e.target.value) }} placeholder="e.g. Guest Lecture on AI" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Date</label>
                    <Input type="date" {...{ value: date, onChange: (e) => setDate(e.target.value) }} />
                  </div>
                  <div>
                    <label className="label">Venue</label>
                    <Input {...{ value: venue, onChange: (e) => setVenue(e.target.value) }} placeholder="e.g. Seminar Hall" />
                  </div>
                </div>
                <Button type="submit" variant="brand" className="w-full" disabled={creating}>
                  {creating ? 'Creating...' : 'Create Event'}
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Upcoming</h2>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {EVENTS.map((e) => (
                  <div key={e.id} className="p-3 bg-ink-surface rounded-lg border border-ink-border">
                    <p className="text-sm font-medium text-ink-text">{e.title}</p>
                    <p className="text-xs text-ink-textMuted">{e.date} &bull; {e.venue}</p>
                    <p className="text-xs text-ink-textMuted">{e.audience}</p>
                    <Badge variant="brand">{e.status}</Badge>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Event List</h2>
          <p className="text-xs text-ink-textMuted">Department events</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Event</Th>
                  <Th className="text-center">Date</Th>
                  <Th className="text-center">Venue</Th>
                  <Th className="text-center">Audience</Th>
                  <Th className="text-center">Status</Th>
                </tr>
              </thead>
              <Tbody>
                {EVENTS.map((e) => (
                  <Tr key={e.id}>
                    <Td className="font-medium text-ink-text">{e.title}</Td>
                    <Td className="text-center">{e.date}</Td>
                    <Td className="text-center">{e.venue}</Td>
                    <Td className="text-center text-xs text-ink-textMuted">{e.audience}</Td>
                    <Td className="text-center"><Badge variant={e.status === 'upcoming' ? 'brand' : 'success'}>{e.status}</Badge></Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>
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
