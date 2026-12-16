import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui/Table'
import { Pagination } from '@/components/shared/Pagination'
import { Users, ArrowRight } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const STUDENTS = [
  { id: 1, name: 'Arjun Rao', usn: 'GMU22CS001', semester: 5, section: 'A', attendance: 85, marks: 78 },
  { id: 2, name: 'Sneha Reddy', usn: 'GMU22CS002', semester: 5, section: 'A', attendance: 92, marks: 85 },
  { id: 3, name: 'Rohan Verma', usn: 'GMU22CS003', semester: 5, section: 'A', attendance: 68, marks: 62 },
  { id: 4, name: 'Ananya Nair', usn: 'GMU22CS004', semester: 5, section: 'B', attendance: 90, marks: 81 },
  { id: 5, name: 'Karthik S', usn: 'GMU22CS005', semester: 5, section: 'B', attendance: 74, marks: 70 },
];

export function FacultyStudents() {
  const [search, setSearch] = useState('');
  const [semester, setSemester] = useState('');
  const [section, setSection] = useState('');
  const [page, setPage] = useState(1);

  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.usn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">My Students</h1>
          <p className="text-ink-textMuted">View and manage students assigned to your subjects.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex-1 max-w-md">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or USN..." />
        </div>
        <div>
          <select value={semester} onChange={(e) => setSemester(e.target.value)} className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
            <option value="">All Semesters</option>
            {[1,2,3,4,5,6,7,8].map((s) => <option key={s} value={String(s)}>Semester {s}</option>)}
          </select>
        </div>
        <div>
          <select value={section} onChange={(e) => setSection(e.target.value)} className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
            <option value="">All Sections</option>
            {['A','B','C'].map((s) => <option key={s} value={s}>Section {s}</option>)}
          </select>
        </div>
        <div className="flex-1 max-w-xs">
          <Button variant="brand" className="w-full"><Users className="w-4 h-4 mr-2" /> Refresh</Button>
        </div>
      </div>

      <Card className="card-hover">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Student</Th>
                  <Th className="text-center">USN</Th>
                  <Th className="text-center">Semester</Th>
                  <Th className="text-center">Section</Th>
                  <Th className="text-center">Attendance</Th>
                  <Th className="text-center">Avg. Marks</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {filtered.slice((page-1)*10, page*10).map((s) => (
                  <Tr key={s.id} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{s.name}</Td>
                    <Td className="text-center text-xs font-mono text-ink-textMuted">{s.usn}</Td>
                    <Td className="text-center">{s.semester}</Td>
                    <Td className="text-center">{s.section}</Td>
                    <Td className="text-center"><Badge variant={s.attendance < 75 ? 'danger' : 'success'}>{s.attendance}%</Badge></Td>
                    <Td className="text-center">{s.marks}</Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => {}} className="w-8 h-8 p-0"><ArrowRight className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
                {filtered.length === 0 && (
                  <Tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-ink-textMuted">No students found</td>
                  </Tr>
                )}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Pagination page={page} pageSize={10} total={filtered.length} onChange={setPage} />
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
