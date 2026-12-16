import * as React from 'react';
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { StatisticCard, EmptyState, LoadingSkeleton } from '@/components/shared'
import { Briefcase, GraduationCap, FileText, ArrowRight } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'
import type { CareerProfile } from '@/types'

const PLACEMENTS = [
  { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', package: '8.5 LPA', cgpa: 7.0, branches: ['CSE', 'ISE', 'ECE'], applyBy: 'Oct 5, 2025', status: 'open' as const, logo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TechCorp' },
  { id: 2, company: 'GlobalBiz Systems', role: 'Associate Engineer', package: '6.0 LPA', cgpa: 6.5, branches: ['CSE', 'EEE', 'ME', 'CE'], applyBy: 'Oct 12, 2025', status: 'open' as const, logo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GlobalBiz' },
  { id: 3, company: 'CloudNative Inc', role: 'DevOps Trainee', package: '7.2 LPA', cgpa: 7.5, branches: ['CSE', 'ISE'], applyBy: 'Oct 20, 2025', status: 'upcoming' as const, logo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CloudNative' },
];

const CERTIFICATIONS = [
  'AWS Certified Cloud Practitioner',
  'Google Data Analytics Professional Certificate',
  'Microsoft Certified: Azure Fundamentals',
  'Oracle Certified Java Programmer',
  'Cisco CCNA',
];

const ROADMAP = [
  { topic: 'Data Structures & Algorithms', priority: 'high' as const, time: '8 weeks' },
  { topic: 'Full Stack Web Development', priority: 'high' as const, time: '10 weeks' },
  { topic: 'System Design Basics', priority: 'medium' as const, time: '6 weeks' },
  { topic: 'Soft Skills & Interview Prep', priority: 'medium' as const, time: '4 weeks' },
];

export function StudentCareer() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<CareerProfile | null>(null);

  useEffect(() => {
    mockService.getCareerProfile().then((p: any) => { setProfile(p); setLoading(false); });
  }, []);

  const hasProfile = !!profile;

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[1,2,3].map((i) => <LoadingSkeleton key={i} height={110} />)}
        </div>
        <LoadingSkeleton height="300" />
        <LoadingSkeleton height="300" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Career Guidance</h1>
          <p className="text-ink-textMuted">Skills, certifications, internships, and placement opportunities.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowLeftIcon /> Back</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatisticCard title="Placements This Year" value="24" subtitle="Students placed" icon={Briefcase} />
        <StatisticCard title="Highest Package" value="18 LPA" icon={GraduationCap} />
        <StatisticCard title="Eligible Companies" value={PLACEMENTS.filter((p) => p.status === 'open').length} icon={Briefcase} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Skills Profile */}
          <Card className="card-hover mb-6">
            <CardHeader className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-ink-text">Your Skills Profile</h2>
                <p className="text-xs text-ink-textMuted">Assess your interests and technical skills</p>
              </div>
              {!hasProfile && (
                <Button size="sm" variant="brand" onClick={() => {}}>Complete Profile</Button>
              )}
            </CardHeader>
            <CardBody className="p-6">
              {hasProfile ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-ink-textMuted mb-1">Technical Skills</p>
                    <div className="flex gap-2 flex-wrap">
                      {(profile!.technical_skills || 'Java, Python, SQL, React').split(', ').map((s: string) => (
                        <span key={s} className="px-2 py-1 rounded bg-brand-500/10 border border-brand-500/20 text-xs text-brand-300">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-ink-textMuted mb-1">Interests</p>
                    <p className="text-sm text-ink-textMuted">{profile!.interests || 'Software development, AI/ML'}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <FileText className="w-10 h-10 text-ink-textMuted mx-auto mb-3" />
                  <p className="text-sm font-medium text-ink-text mb-2">No skills profile yet</p>
                  <p className="text-xs text-ink-textMuted mb-4">Complete your profile to get personalized career recommendations.</p>
                  <Button variant="brand">Complete Career Profile</Button>
                </div>
              )}
            </CardBody>
          </Card>

          {/* Placements */}
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Placement Opportunities</h2>
              <p className="text-xs text-ink-textMuted">On-campus drives and job openings</p>
            </CardHeader>
            <CardBody className="p-0">
              <div className="divide-y divide-ink-border">
                {PLACEMENTS.map((p) => (
                  <div key={p.id} className="p-4 flex items-center justify-between hover:bg-ink-surface/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden">
                        <img src={p.logo} alt={p.company} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-text">{p.company}</p>
                        <p className="text-xs text-ink-textMuted">{p.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-brand-300">{p.package}</p>
                      <p className="text-xs text-ink-textMuted">Apply by {p.applyBy}</p>
                      <Badge variant={p.status === 'open' ? 'success' : 'brand'}>{p.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          {/* Recommendations */}
          <Card className="card-hover mb-6">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Recommended Certifications</h2>
              <p className="text-xs text-ink-textMuted">Boost your employability</p>
            </CardHeader>
            <CardBody className="p-4">
              <ul className="space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <li key={c} className="flex items-center gap-2 p-2 bg-ink-surface rounded-lg border border-ink-border/50">
                    <GraduationCap className="w-4 h-4 text-brand-300 shrink-0" />
                    <span className="text-sm text-ink-text">{c}</span>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          {/* Roadmap */}
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Personalized Learning Roadmap</h2>
              <p className="text-xs text-ink-textMuted">Suggested learning path</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {ROADMAP.map((r) => (
                  <div key={r.topic} className="flex items-center justify-between p-2 bg-ink-surface rounded-lg border border-ink-border/50">
                    <div>
                      <p className="text-sm font-medium text-ink-text">{r.topic}</p>
                      <p className="text-xs text-ink-textMuted">{r.time}</p>
                    </div>
                    <Badge variant={r.priority === 'high' ? 'danger' : 'warning'}>{r.priority}</Badge>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ArrowLeftIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>;
}
