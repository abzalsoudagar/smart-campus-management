import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight, Plus, Calendar, Download } from 'lucide-react'
import { cn } from '@/utils'

const RESOURCES = [
  { id: 1, name: 'Lecture Hall 101', type: 'Classroom', location: 'Block A', capacity: 120, status: 'available' as const },
  { id: 2, name: 'Computer Lab 1', type: 'Laboratory', location: 'Block B', capacity: 40, status: 'available' as const },
  { id: 3, name: 'Seminar Hall', type: 'Seminar Hall', location: 'Admin Block', capacity: 200, status: 'booked' as const },
  { id: 4, name: 'Projector Kit', type: 'Equipment', location: 'Store Room', capacity: 1, status: 'available' as const },
];

export function AdminResources() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Resource Management</h1>
          <p className="text-ink-textMuted">Manage classrooms, laboratories, equipment, and bookings.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/dashboard"><Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button></Link>
          <Button variant="brand" size="sm"><Plus className="w-4 h-4 mr-1" /> Add Resource</Button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Resources</p>
          <p className="text-2xl font-bold text-ink-text">{RESOURCES.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Available</p>
          <p className="text-2xl font-bold text-ink-text">3</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Booked</p>
          <p className="text-2xl font-bold text-ink-text">1</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Utilization</p>
          <p className="text-2xl font-bold text-brand-300">78%</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Resource Directory</h2>
          <p className="text-xs text-ink-textMuted">Rooms, labs, and equipment availability</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Resource</Th>
                  <Th className="text-center">Type</Th>
                  <Th className="text-center">Location</Th>
                  <Th className="text-center">Capacity</Th>
                  <Th className="text-center">Availability</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {RESOURCES.map((r) => (
                  <Tr key={r.id}>
                    <Td className="font-medium text-ink-text">{r.name}</Td>
                    <Td className="text-center">{r.type}</Td>
                    <Td className="text-center">{r.location}</Td>
                    <Td className="text-center">{r.capacity}</Td>
                    <Td className="text-center"><Badge variant={r.status === 'available' ? 'success' : 'warning'}>{r.status}</Badge></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => {}} className="w-8 h-8 p-0"><Calendar className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6">
        <Card className="card-hover">
          <CardBody className="p-6 text-center">
            <p className="text-sm text-ink-textMuted">Approve or reject resource bookings and monitor maintenance requests.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="brand-outline" size="sm">Manage Bookings</Button>
              <Button variant="brand-outline" size="sm">Maintenance Requests</Button>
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
