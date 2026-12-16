import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight, Users, Download } from 'lucide-react'
import { cn } from '@/utils'

const EVENTS = [
  { id: 1, title: 'TechFest 2025 - AI Hackathon', date: 'Oct 15, 2025', venue: 'Main Auditorium', registrations: 84, status: 'upcoming' as const, approved: false },
  { id: 2, title: 'Annual Cultural Night', date: 'Nov 5, 2025', venue: 'Open Air Theater', registrations: 120, status: 'upcoming' as const, approved: true },
  { id: 3, title: 'Placement Drive - TechCorp', date: 'Oct 20, 2025', venue: 'Placement Cell', registrations: 45, status: 'upcoming' as const, approved: true },
  { id: 4, title: 'IEEE Workshop', date: 'Sep 28, 2025', venue: 'EEE Lab Block', registrations: 58, status: 'completed' as const, approved: true },
];

export function AdminEvents() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Event Management</h1>
          <p className="text-ink-textMuted">Create, approve, and monitor university events.</p>
        </div>
        <Link to="/admin/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Events</p>
          <p className="text-2xl font-bold text-ink-text">{EVENTS.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Pending Approval</p>
          <p className="text-2xl font-bold text-ink-text">1</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Registrations</p>
          <p className="text-2xl font-bold text-brand-300">307</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Upcoming</p>
          <p className="text-2xl font-bold text-ink-text">3</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Event List</h2>
          <p className="text-xs text-ink-textMuted">All campus events and registration status</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Event</Th>
                  <Th className="text-center">Date</Th>
                  <Th className="text-center">Venue</Th>
                  <Th className="text-center">Registrations</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-center">Approval</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {EVENTS.map((e) => (
                  <Tr key={e.id}>
                    <Td className="font-medium text-ink-text">{e.title}</Td>
                    <Td className="text-center">{e.date}</Td>
                    <Td className="text-center">{e.venue}</Td>
                    <Td className="text-center">{e.registrations}</Td>
                    <Td className="text-center"><Badge variant={e.status === 'completed' ? 'success' : 'brand'}>{e.status}</Badge></Td>
                    <Td className="text-center"><Badge variant={e.approved ? 'success' : 'warning'}>{e.approved ? 'Approved' : 'Pending'}</Badge></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => {}} className="w-8 h-8 p-0"><Users className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 p-6 bg-ink-card border border-ink-border rounded-xl text-center">
        <div className="flex items-center justify-center gap-2">
          <Download className="w-5 h-5 text-brand-300" />
          <span className="text-sm text-ink-textMuted">Event Report</span>
        </div>
        <p className="text-xs text-ink-textMuted mt-2">Export event statistics and registrations.</p>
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
