import * as React from 'react';
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Database, ArrowRight, Clock, RefreshCw } from 'lucide-react'
import { cn } from '@/utils'

const PROVIDERS = [
  { name: 'OpenAI', service: 'ChatGPT API', status: 'online', usage: 1250, limit: 5000, errorRate: 0.2 },
  { name: 'Anthropic', service: 'Claude API', status: 'online', usage: 890, limit: 3000, errorRate: 0.1 },
  { name: 'Google', service: 'Gemini API', status: 'degraded', usage: 2100, limit: 4000, errorRate: 1.8 },
];

const USAGE_STATS = [
  { module: 'AI Study Assistant', requests: 420, errors: 2 },
  { module: 'AI Campus Assistant', requests: 310, errors: 1 },
  { module: 'AI Faculty Assistant', requests: 180, errors: 0 },
  { module: 'Career Recommendations', requests: 95, errors: 3 },
];

export function AdminAIManagement() {
  const [refreshing, setRefreshing] = React.useState(false);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">AI Management Centre</h1>
          <p className="text-ink-textMuted">Monitor AI services and usage across the platform.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/dashboard"><Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button></Link>
          <Button variant="ghost" size="sm" onClick={() => setRefreshing(true)} disabled={refreshing}>
            <RefreshCw className={cn('w-4 h-4 mr-1', refreshing && 'animate-spin')} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">AI Providers</p>
          <p className="text-2xl font-bold text-ink-text">{PROVIDERS.length}</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Total Requests (Today)</p>
          <p className="text-2xl font-bold text-brand-300">1,005</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Error Rate</p>
          <p className="text-2xl font-bold text-ink-text">0.4%</p>
        </div>
        <div className="p-4 bg-ink-card border border-ink-border rounded-xl">
          <p className="text-xs text-ink-textMuted">Active Modules</p>
          <p className="text-2xl font-bold text-ink-text">4</p>
        </div>
      </div>

      <Card className="card-hover">
        <CardHeader>
          <h2 className="font-semibold text-ink-text">AI Provider Status</h2>
          <p className="text-xs text-ink-textMuted">Service availability and usage</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <Th>Provider</Th>
                  <Th className="text-center">Service</Th>
                  <Th className="text-center">Status</Th>
                  <Th className="text-center">Usage</Th>
                  <Th className="text-center">Limit</Th>
                  <Th className="text-center">Error Rate</Th>
                </tr>
              </thead>
              <Tbody>
                {PROVIDERS.map((p) => (
                  <Tr key={p.name}>
                    <Td className="font-medium text-ink-text">{p.name}</Td>
                    <Td className="text-center">{p.service}</Td>
                    <Td className="text-center"><Badge variant={p.status === 'online' ? 'success' : p.status === 'degraded' ? 'warning' : 'danger'}>{p.status}</Badge></Td>
                    <Td className="text-center">{p.usage}</Td>
                    <Td className="text-center">{p.limit}</Td>
                    <Td className="text-center">{p.errorRate}%</Td>
                  </Tr>
                ))}
              </Tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">AI Usage by Module</h2>
            <p className="text-xs text-ink-textMuted">Requests per AI-powered module</p>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-3">
              {USAGE_STATS.map((u) => (
                <div key={u.module} className="flex items-center justify-between p-3 bg-ink-surface rounded-lg border border-ink-border">
                  <div>
                    <p className="text-sm font-medium text-ink-text">{u.module}</p>
                    <p className="text-xs text-ink-textMuted">{u.requests} requests</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink-text">{u.requests}</p>
                    <p className="text-xs text-ink-textMuted">{u.errors} errors</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <h2 className="font-semibold text-ink-text">Configuration</h2>
            <p className="text-xs text-ink-textMuted">AI provider settings</p>
          </CardHeader>
          <CardBody className="p-6">
            <div className="space-y-4">
              <div className="p-4 bg-ink-surface rounded-lg border border-ink-border">
                <p className="text-xs text-ink-textMuted mb-2">API Configuration</p>
                <p className="text-xs text-ink-textMuted">Provider API keys are managed securely in the backend and are never exposed in the frontend.</p>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-ink-textMuted">Default AI Provider</label>
                <select className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
                  <option>OpenAI (ChatGPT)</option>
                  <option>Anthropic (Claude)</option>
                  <option>Google (Gemini)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-ink-textMuted">Daily Usage Limit (requests)</label>
                <InputNumber value={10000} />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-ink-textMuted">Content Moderation</label>
                <select className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500">
                  <option>Enabled</option>
                  <option>Disabled</option>
                </select>
              </div>
              <Button variant="brand" className="w-full" onClick={() => {}}>Save Configuration</Button>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 p-4 bg-ink-surface rounded-lg border border-ink-border">
        <div className="flex items-start gap-2">
          <Clock className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <p className="text-sm font-medium text-ink-text">Responsible AI Notice</p>
            <p className="text-xs text-ink-textMuted mt-1">
              AI-generated content is labeled and must be reviewed by staff before use. AI outputs are not used to make automated academic or administrative decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}

function InputNumber({ value }: { value: number }) {
  return <input type="number" defaultValue={value} className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500" />;
}

function Th(props: any) { return <th {...props} />; }
function Td(props: any) { return <td {...props} />; }
function Tr(props: any) { return <tr {...props} />; }
function Tbody(props: any) { return <tbody {...props} />; }
function Thead(props: any) { return <thead {...props} />; }
