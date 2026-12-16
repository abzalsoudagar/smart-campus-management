import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/shared/Pagination'
import { Settings, Plus, Trash2, Edit3 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn } from '@/utils';

const DEPARTMENTS = [
  { id: 1, name: 'Computer Science & Engineering', code: 'CSE', description: 'Core computing department', head: 'Dr. Anita Sharma' },
  { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and communications', head: 'Prof. K. Rao' },
  { id: 3, name: 'Electrical & Electronics Engineering', code: 'EEE', description: 'Power and electronics', head: 'Dr. Meena Nair' },
  { id: 4, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical systems', head: 'Prof. S. Kumar' },
];

export function AdminDepartments() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [form, setForm] = React.useState({ name: '', code: '', description: '', head: '' });

  const filtered = DEPARTMENTS.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.code.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => { setForm({ name: '', code: '', description: '', head: '' }); setOpen(true); };
  const handleEdit = (d: any) => { setForm({ name: d.name, code: d.code, description: d.description || '', head: d.head }); setOpen(true); };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Department Management</h1>
          <p className="text-ink-textMuted">Create and manage academic departments.</p>
        </div>
        <Button variant="brand" size="sm" onClick={handleAdd}><Plus className="w-4 h-4 mr-1" /> Add Department</Button>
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
                  <Th>Department</Th>
                  <Th className="text-center">Code</Th>
                  <Th className="text-center">Head of Department</Th>
                  <Th className="text-center">Courses</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {filtered.slice((page - 1) * 10, page * 10).map((d) => (
                  <Tr key={d.id}>
                    <Td className="font-medium text-ink-text">{d.name}</Td>
                    <Td className="text-center text-xs font-mono text-brand-300">{d.code}</Td>
                    <Td className="text-center">{d.head}</Td>
                    <Td className="text-center">4</Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(d)} className="w-8 h-8 p-0"><Edit3 className="w-4 h-4" /></Button>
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
          <h3 className="text-lg font-bold mb-6">Department Details</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success('Department saved'); setOpen(false); }}>
            <div>
              <label className="label">Department Name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Department Code</label>
              <Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </div>
            <div>
              <label className="label">Description</label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label className="label">Head of Department</label>
              <Input value={form.head} onChange={(e) => setForm({ ...form, head: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="brand" type="submit">Save Department</Button>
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
