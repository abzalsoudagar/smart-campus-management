import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Download, Save, Copy, FileText, Brain } from 'lucide-react';
import { academicAssistanceApi } from '../services/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Input';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import toast from 'react-hot-toast';
import { cn } from '../utils/helpers';

const assistanceSchema = z.object({
  subject_id: z.string().min(1, 'Please select a subject'),
  topic: z.string().min(2, 'Topic must be at least 2 characters'),
  content_type: z.string().min(1, 'Please select content type'),
  additional_instructions: z.string().optional(),
});

type AssistanceForm = z.infer<typeof assistanceSchema>;

const contentTypes = [
  { value: 'summary', label: 'Chapter Summary', description: 'Concise summary of a chapter/topic' },
  { value: 'notes', label: 'Study Notes', description: 'Detailed study notes with key concepts' },
  { value: 'mcq', label: 'Multiple Choice Questions', description: 'MCQs with answers and explanations' },
  { value: 'short_answer', label: 'Short Answer Questions', description: 'Short answer questions with model answers' },
  { value: 'question_paper', label: 'Practice Question Paper', description: 'Full question paper with marks distribution' },
  { value: 'revision_topics', label: 'Important Revision Topics', description: 'Key topics to focus on for exams' },
];

const subjects = [
  { id: '1', name: 'Engineering Mathematics I', code: 'MAT101' },
  { id: '2', name: 'Engineering Physics', code: 'PHY101' },
  { id: '3', name: 'Electronic Devices and Circuits', code: 'ECE201' },
  { id: '4', name: 'Digital Logic Design', code: 'ECE202' },
  { id: '5', name: 'Signals and Systems', code: 'ECE303' },
  { id: '6', name: 'Microcontrollers and Applications', code: 'ECE401' },
  { id: '7', name: 'Control Systems', code: 'ECE402' },
  { id: '8', name: 'Analog Communication', code: 'ECE403' },
];

export function AcademicAssistancePage() {
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [contentId, setContentId] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedContent, setSavedContent] = useState<any[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    setValue,
  } = useForm<AssistanceForm>({
    resolver: zodResolver(assistanceSchema),
    defaultValues: {
      subject_id: '',
      topic: '',
      content_type: '',
      additional_instructions: '',
    },
  });

  const onSubmit = async (data: AssistanceForm) => {
    setIsGenerating(true);
    try {
      const response = await academicAssistanceApi.generateContent(data);
      setGeneratedContent(response.data.generated_content);
      setContentId(response.data.id);
      toast.success('Content generated successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to generate content');
      setGeneratedContent('');
      setContentId(null);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!contentId) return;
    try {
      await academicAssistanceApi.saveContent(contentId);
      toast.success('Content saved to your library!');
      // Refresh saved content
      const response = await academicAssistanceApi.getSavedContent();
      setSavedContent(response.data);
    } catch (error: any) {
      toast.error('Failed to save content');
    }
  };

  const handleCopy = async () => {
    if (!generatedContent) return;
    try {
      await navigator.clipboard.writeText(generatedContent);
      toast.success('Copied to clipboard!');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDownload = () => {
    if (!generatedContent) return;
    const blob = new Blob([generatedContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `academic-content-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadSavedContent = async () => {
    try {
      const response = await academicAssistanceApi.getSavedContent();
      setSavedContent(response.data);
    } catch (error) {
      console.error('Failed to load saved content:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Academic Assistance</h1>
          <p className="text-slate-500 mt-1">Generate study materials using AI</p>
        </div>
        <Button variant="ghost" onClick={() => setShowHistory(!showHistory)}>
          {showHistory ? 'Hide History' : 'Show History'}
        </Button>
      </div>

      {/* Generation Form */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-slate-900">Generate Content</h2>
          <p className="text-sm text-slate-500">Select subject, topic, and content type</p>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Select
                label="Subject"
                options={subjects.map(s => ({ value: s.id, label: `${s.name} (${s.code})` }))}
                placeholder="Select a subject"
                {...register('subject_id')}
                error={errors.subject_id?.message}
              />
              <Input
                label="Topic"
                placeholder="e.g., Fourier Series, Transistor Amplifiers"
                {...register('topic')}
                error={errors.topic?.message}
              />
            </div>

            <Select
              label="Content Type"
              options={contentTypes.map(c => ({ value: c.value, label: c.label }))}
              placeholder="Select content type"
              {...register('content_type')}
              error={errors.content_type?.message}
            />

            <div className="relative">
              {watch('content_type') && (
                <div className="mb-3 p-3 bg-slate-50 rounded-lg text-sm text-slate-600">
                  {contentTypes.find(c => c.value === watch('content_type'))?.description}
                </div>
              )}
            </div>

            <Input
              label="Additional Instructions (Optional)"
              type="textarea"
              placeholder="Any specific requirements, focus areas, or format preferences..."
              {...register('additional_instructions')}
              rows={3}
            />

            <div className="flex gap-3">
              <Button type="submit" className="flex-1" loading={isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    Generate Content
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => reset()}>
                Clear
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>

      {/* Generated Content */}
      {generatedContent && (
        <Card>
          <CardHeader action={
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                <Copy className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4" />
              </Button>
              {contentId && (
                <Button variant="ghost" size="sm" onClick={handleSave}>
                  <Save className="w-4 h-4" />
                </Button>
              )}
            </div>
          }>
            <h2 className="text-lg font-semibold text-slate-900">Generated Content</h2>
          </CardHeader>
          <CardBody>
            <div className="prose prose-slate max-w-none whitespace-pre-wrap bg-slate-50 p-4 rounded-lg border border-slate-200 min-h-[200px]">
              {generatedContent}
            </div>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Disclaimer:</strong> This content is AI-generated and should be reviewed for accuracy before use. 
                It is provided as a draft assistance tool only.
              </p>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Saved Content History */}
      {showHistory && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-900">Saved Content</h2>
          </CardHeader>
          <CardBody>
            {savedContent.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <FileText className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                <p>No saved content yet. Generate and save content to see it here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedContent.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate">{item.topic}</p>
                      <p className="text-sm text-slate-500">
                        {item.subject} • {item.content_type} • {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => { setGeneratedContent(item.generated_content); setContentId(item.id); }}>
                      View
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      )}
    </div>
  );
}