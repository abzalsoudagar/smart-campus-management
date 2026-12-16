import * as React from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { MapPin, ArrowRight, Settings, Book, Microscope, Bed, Utensils, Shield } from 'lucide-react'
import { mockService } from '@/services'
import { cn } from '@/utils'

const LOCATIONS = [
  { id: 1, name: 'CSE Department', category: 'Department', Settings: 'Block A, 1st Floor', icon: Settings },
  { id: 2, name: 'ECE Department', category: 'Department', Settings: 'Block A, 2nd Floor', icon: Settings },
  { id: 3, name: 'Computer Lab 1', category: 'Laboratory', Settings: 'Block B, Ground Floor', icon: Microscope },
  { id: 4, name: 'Central Library', category: 'Library', Settings: 'Block C, All Floors', icon: Book },
  { id: 5, name: 'Admin Block', category: 'Administration', Settings: 'Admin Block, Ground Floor', icon: Shield },
  { id: 6, name: 'Student Canteen', category: 'Canteen', Settings: 'Block D, Ground Floor', icon: Utensils },
  { id: 7, name: 'Boys Hostel', category: 'Hostel', Settings: 'Hostel Block B', icon: Bed },
];

const CATEGORY_COLORS: Record<string, string> = {
  Department: 'bg-brand-500/10 text-brand-300 border-brand-500/20',
  Laboratory: 'bg-accent/10 text-accent border-accent/20',
  Library: 'bg-success/10 text-success border-success/20',
  Administration: 'bg-warning/10 text-warning border-warning/20',
  Canteen: 'bg-brand-500/10 text-brand-300 border-brand-500/20',
  Hostel: 'bg-accent/10 text-accent border-accent/20',
};

export function StudentCampusMap() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const filtered = LOCATIONS.filter((l) => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) || l.Settings.toLowerCase().includes(search.toLowerCase());
    const matchCat = filter ? l.category === filter : true;
    return matchSearch && matchCat;
  });

  const categories = [...new Set(LOCATIONS.map((l) => l.category))];

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Campus Map &amp; Services</h1>
          <p className="text-ink-textMuted">Find departments, labs, library, and campus facilities.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowRightIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-3 w-4 h-4 text-ink-textMuted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search location..."
            className="w-full pl-9 pr-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          />
        </div>
        <div className="flex-1">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-3 py-2 bg-ink-card border border-ink-border rounded-lg text-sm text-ink-text focus:outline-none focus:border-brand-500"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-3">
          <div className="relative h-[500px] bg-ink-card border border-ink-border rounded-xl overflow-hidden flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-ink-textMuted mb-3 opacity-50" />
              <h3 className="text-lg font-semibold text-ink-text">Interactive Campus Map</h3>
              <p className="text-xs text-ink-textMuted">Map view coming soon. Use the directory below to navigate.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="card-hover">
            <CardHeader>
              <h2 className="font-semibold text-ink-text">Directory</h2>
              <p className="text-xs text-ink-textMuted">{filtered.length} locations</p>
            </CardHeader>
            <CardBody className="p-4">
              <div className="space-y-3">
                {filtered.map((l) => {
                  const Icon = l.icon;
                  return (
                    <div key={l.id} className="flex items-center gap-3 p-3 bg-ink-surface rounded-lg border border-ink-border hover:bg-ink-surface/50 transition-colors cursor-pointer">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium border', CATEGORY_COLORS[l.category])}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-text truncate">{l.name}</p>
                        <p className="text-xs text-ink-textMuted truncate">{l.Settings}</p>
                      </div>
                      <Badge variant="brand" className="text-xs">{l.category}</Badge>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Library Information', icon: Book, desc: 'Open 8 AM - 10 PM. Digital resources available.' },
          { name: 'Lost &amp; Found', icon: Shield, desc: 'Report or claim lost items at the admin office.' },
          { name: 'Facility Booking', icon: Microscope, desc: 'Book labs and seminar halls online.' },
        ].map((item) => (
          <Card key={item.name} className="card-hover p-4">
            <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-300 mb-3">
              <item.icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-ink-text">{item.name}</h3>
            <p className="text-xs text-ink-textMuted mt-1">{item.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>;
}
