import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/shared/Pagination'
import { BookOpen, Plus, Trash2, Edit3 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn } from '@/utils';

const DEPARTMENTS = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' },
];

const COURSES = [
  { id: 1, name: 'Bachelor of Technology', code: 'B.Tech', department: 'CSE', duration: 4 },
  { id: 2, name: 'Bachelor of Technology', code: 'B.Tech', department: 'ECE', duration: 4 },
];

export function AdminCourses() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [form, setForm] = React.useState({ name: '', code: '', department_id: '', duration_years: '4' });

  const filtered = COURSES.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => { setForm({ name: '', code: '', department_id: '', duration_years: '4' }); setOpen(true); };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Course Management</h1>
          <p className="text-ink-textMuted">Create and manage academic courses and semesters.</p>
        </div>
        <Button variant="brand" size="sm" onClick={handleAdd}><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
      </div>

      <div className="mb-6 flex-1 max-w-lg">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or code..." />
      </div>

      <Card className="card-hover">
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Course</Th>
                  <Th className="text-center">Code</Th>
                  <Th className="text-center">Department</Th>
                  <Th className="text-center">Duration (Years)</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {filtered.slice((page - 1) * 10, page * 10).map((c) => (
                  <Tr key={c.id}>
                    <Td className="font-medium text-ink-text">{c.name}</Td>
                    <Td className="text-center text-xs font-mono text-brand-300">{c.code}</Td>
                    <Td className="text-center">{c.department}</Td>
                    <Td className="text-center">{c.duration}</Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => {}} className="w-8 h-8 p-0"><Edit3 className="w-4 h-4" /></Button>
                      <Button size="sm" variant="danger" onClick={() => {}} className="w-8 h-8 p-0"><Trash2 className="w-4 h-4" /></Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Pagination page={page} pageSize={10} total={filtered.length} onChange={setPage} />

      <div className={cn('fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm', open ? '' : 'hidden')}>
        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg text-ink-text w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
          <h3 className="text-lg font-bold mb-6">Course Details</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success('Course saved'); setOpen(false); }}>
            <div>
              <label className="label">Course Name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Course Code</label>
              <Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </div>
            <div>
              <label className="label">Department</label>
              <select value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })} className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
                {DEPARTMENTS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Duration (Years)</label>
              <Input type="number" value={form.duration_years} onChange={(e) => setForm({ ...form, duration_years: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="brand" type="submit">Save Course</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
