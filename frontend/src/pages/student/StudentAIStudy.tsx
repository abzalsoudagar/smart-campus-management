import * as React from 'react';
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FileUploader } from '@/components/shared/FileUploader'
import { StatisticCard, LoadingSkeleton, EmptyState } from '@/components/shared'
import { Bot, FileText, Upload, Clock, Copy, CheckCircle } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const CONTENT_TYPES = [
  { value: 'summary', label: 'Chapter Summary' },
  { value: 'notes', label: 'Detailed Study Notes' },
  { value: 'mcq', label: 'MCQs' },
  { value: 'fillblanks', label: 'Fill-in-the-Blanks' },
  { value: 'short', label: 'Short-Answer Questions' },
  { value: 'long', label: 'Long-Answer Questions' },
  { value: 'practice', label: 'Practice Test' },
  { value: 'explain', label: 'Explain Difficult Topic' },
];

const SUBJECTS = [
  { id: 1, name: 'Artificial Intelligence', code: 'CS301' },
  { id: 2, name: 'Database Management Systems', code: 'CS302' },
  { id: 3, name: 'Computer Networks', code: 'CS303' },
  { id: 4, name: 'Operating Systems', code: 'CS304' },
];

export function StudentAIStudy() {
  const [files, setFiles] = useState<File[]>([]);
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('summary');
  const [subjectId, setSubjectId] = useState<number | null>(null);
  const [instructions, setInstructions] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{ content: string; aiGenerated: boolean } | null>(null);
  const [saved, setSaved] = useState<Record<number, boolean>>({});

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setGenerating(true);
    try {
      const data = await mockService.generateAcademicContent({
        subject_id: subjectId || 0,
        topic,
        content_type: contentType,
        additional_instructions: instructions,
      });
      setResult({ content: data.generated_content, aiGenerated: true });
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async (id: number) => {
    await mockService.saveContent(id);
    setSaved({ ...saved, [id]: true });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // can't import toast here easily; just visual
  };

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">AI Study Assistant</h1>
          <p className="text-ink-textMuted">Upload notes and generate AI-powered study materials.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowLeftIcon /> Back</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Upload + Generate */}
        <div className="lg:col-span-3">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Upload Study Material</h2>
              <p className="text-xs text-ink-textMuted">PDF, DOCX, notes, presentations</p>
            </CardHeader>
            <CardBody className="p-6">
              <FileUploader value={files} onChange={setFiles} accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" />
            </CardBody>
          </Card>

          <Card className="card-hover mt-6">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Generate Content</h2>
              <p className="text-xs text-ink-textMuted">Create summaries, notes, MCQs and practice tests</p>
            </CardHeader>
            <CardBody className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="label">Subject</label>
                  <select
                    value={subjectId ? String(subjectId) : ''}
                    onChange={(e) => setSubjectId(e.target.value ? Number(e.target.value) : null)}
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  >
                    <option value="">Select subject</option>
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Content Type</label>
                  <div className="flex gap-2 wrap">
                    {CONTENT_TYPES.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => setContentType(c.value)}
                        className={cn(
                          'px-3 py-2 rounded-lg text-sm border transition-colors',
                          contentType === c.value
                            ? 'bg-brand-500/10 border-brand-500 text-brand-300'
                            : 'bg-ink-surface border-ink-border text-ink-textMuted hover:bg-ink-surface/50',
                        )}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">Topic</label>
                  <input
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Neural Networks, SQL Joins, OS Scheduling"
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="label">Additional Instructions (optional)</label>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    rows={3}
                    placeholder="Any specific focus areas..."
                    className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
                  />
                </div>
                <Button variant="brand" className="w-full" onClick={handleGenerate} disabled={generating || !topic.trim()}>
                  {generating ? <Clock className="w-4 h-4 mr-2 animate-spin" /> : <Bot className="w-4 h-4 mr-2" />} Generate Content
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right: Result */}
        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Generated Content</h2>
              <p className="text-xs text-ink-textMuted">AI-generated &mdash; review before use</p>
            </CardHeader>
            <CardBody className="p-4">
              {!result ? (
                <div className="h-64 flex flex-col items-center justify-center text-center">
                  <Upload className="w-10 h-10 text-ink-textMuted mb-3" />
                  <p className="text-sm text-ink-textMuted">No content generated yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="accent" className="text-xs">AI-GENERATED</Badge>
                    <span className="text-xs text-ink-textDim">Review & edit before saving</span>
                  </div>
                  <div className="h-48 overflow-y-auto p-4 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-textMuted whitespace-pre-wrap break-words">
                    {result.content}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleCopy(result.content)} className="flex-1">
                      <Copy className="w-4 h-4 mr-1" /> Copy
                    </Button>
                    <Button
                      size="sm"
                      variant={saved[Date.now()] ? 'success' : 'brand'}
                      onClick={() => {
                        // save the latest generated; use a pseudo id
                        handleSave(Date.now());
                      }}
                      className="flex-1"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" /> Save
                    </Button>
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          <div className="mt-6">
            <Card className="card-hover">
              <CardBody className="p-4">
                <h3 className="text-sm font-semibold text-ink-text mb-3">Tips</h3>
                <ul className="text-xs text-ink-textMuted space-y-2 list-disc pl-4">
                  <li>Upload your lecture notes or textbook chapters</li>
                  <li>Select a content type and topic</li>
                  <li>Review AI output before using for exams</li>
                  <li>Save useful materials for later</li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Saved Study Materials</h2>
            <p className="text-xs text-ink-textMuted">Previously generated and saved content</p>
          </CardHeader>
          <CardBody>
            <EmptyState icon="list" title="No saved materials yet" description="Generate and save content to access it here." />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function ArrowLeftIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>;
}
