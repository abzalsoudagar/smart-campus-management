import { FileUploader } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { ArrowRight, FileText, Download, Upload } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const SUBJECTS = [
  { id: 1, name: 'Artificial Intelligence', code: 'CS301' },
  { id: 2, name: 'Database Management Systems', code: 'CS302' },
  { id: 3, name: 'Computer Networks', code: 'CS303' },
];

const MATERIALS = [
  { id: 1, name: 'AI Lecture Notes - Week 1', subject: 'AI', type: 'pdf', size: '2.4 MB', uploaded: 'Sep 25', published: true },
  { id: 2, name: 'DBMS ER Diagrams', subject: 'DBMS', type: 'pdf', size: '1.8 MB', uploaded: 'Sep 23', published: true },
  { id: 3, name: 'Networking Slides', subject: 'Networks', type: 'ppt', size: '5.2 MB', uploaded: 'Sep 20', published: false },
];

export function FacultyStudyMaterial() {
  const [subject, setSubject] = useState(SUBJECTS[0].id);
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!title || files.length === 0) return;
    setUploading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      toast.success('Material uploaded and published');
      setTitle(''); setFiles([]);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Study Material</h1>
          <p className="text-ink-textMuted">Upload and publish course materials for students.</p>
        </div>
        <Link to="/faculty/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Upload Material</h2>
            </CardHeader>
            <CardBody className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); handleUpload(); }} className="space-y-4">
                <div>
                  <label className="label">Subject</label>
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
                  <label className="label">Title</label>
                  <Input {...{ value: title, onChange: (e) => setTitle(e.target.value) }} placeholder="e.g. AI Lecture Notes Week 1" />
                </div>
                <div>
                  <label className="label">Files</label>
                  <FileUploader value={files} onChange={setFiles} accept=".pdf,.doc,.docx,.ppt,.pptx,.zip" />
                </div>
                <Button type="submit" variant="brand" className="w-full flex items-center justify-center gap-2" disabled={uploading || !title || files.length === 0}>
                  <Upload className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Upload & Publish'}
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Supported Formats</h2>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3 text-xs text-ink-textMuted">
                <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> PDF documents</div>
                <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> Word documents</div>
                <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> Presentations</div>
                <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> Text files</div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">Published Materials</h2>
          <p className="text-xs text-ink-textMuted">Materials visible to students</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Material</Th>
                  <Th className="text-center">Subject</Th>
                  <Th className="text-center">Type</Th>
                  <Th className="text-center">Size</Th>
                  <Th className="text-center">Uploaded</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-right">Action</Th>
                </tr>
              </thead>
              <Tbody>
                {MATERIALS.map((m) => (
                  <Tr key={m.id} className="hover:bg-ink-surface/30 transition-colors">
                    <Td className="font-medium text-ink-text">{m.name}</Td>
                    <Td className="text-center">{m.subject}</Td>
                    <Td className="text-center text-xs text-ink-textMuted">{m.type.toUpperCase()}</Td>
                    <Td className="text-center">{m.size}</Td>
                    <Td className="text-center text-xs text-ink-textMuted">{m.uploaded}</Td>
                    <Td className="text-center"><Badge variant={m.published ? 'success' : 'brand'}>{m.published ? 'Published' : 'Draft'}</Badge></Td>
                    <Td className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => toast.success('Downloading')}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </Td>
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
