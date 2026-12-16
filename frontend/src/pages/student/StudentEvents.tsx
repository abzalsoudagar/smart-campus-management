import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FilterPanel, FilterButton } from '@/components/shared/FilterPanel'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Calendar, Ticket, MapPin, Users, Clock, Search } from 'lucide-react'
import { mockService } from '@/services'
import { toast } from 'react-hot-toast'
import { cn } from '@/utils'

const EVENTS = [
  { id: 1, title: 'TechFest 2025 - AI Hackathon', date: 'Oct 15, 2025', time: '09:00 AM', venue: 'Main Auditorium', category: 'Technical', status: 'upcoming' as const, registered: true, poster: 'https://images.unsplash.com/photo-1535377278547-81ab0481b75a?w=600&q=80' },
  { id: 2, title: 'Annual Cultural Night', date: 'Nov 5, 2025', time: '06:00 PM', venue: 'Open Air Theater', category: 'Cultural', status: 'upcoming' as const, registered: false, poster: 'https://images.unsplash.com/photo-1533174072545-7d44671ac05c?w=600&q=80' },
  { id: 3, title: 'Placement Drive - TechCorp', date: 'Oct 20, 2025', time: '09:30 AM', venue: 'Placement Cell', category: 'Placement', status: 'upcoming' as const, registered: false, poster: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80' },
  { id: 4, title: 'IEEE Student Workshop', date: 'Sep 28, 2025', time: '10:00 AM', venue: 'EEE Lab Block', category: 'Workshop', status: 'completed' as const, registered: true, poster: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
];

const CATEGORIES = [
  { label: 'All', value: '' },
  { label: 'Technical', value: 'Technical' },
  { label: 'Cultural', value: 'Cultural' },
  { label: 'Sports', value: 'Sports' },
  { label: 'Workshop', value: 'Workshop' },
  { label: 'Placement', value: 'Placement' },
];

export function StudentEvents() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [registeredTab, setRegisteredTab] = useState<'all' | 'registered'>('all');

  const filtered = EVENTS.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.venue.toLowerCase().includes(search.toLowerCase());
    const matchCat = category ? e.category === category : true;
    const matchReg = registeredTab === 'registered' ? e.registered : true;
    return matchSearch && matchCat && matchReg;
  });

  const handleRegister = async (id: number) => {
    const e = EVENTS.find((x) => x.id === id)!;
    if (e.registered) {
      toast.success('Already registered for this event');
      return;
    }
    await mockService.registerForEvent(id);
    toast.success('Registered successfully!');
    setRegisteredTab('all');
  };

  const handleCancel = async (id: number) => {
    await mockService.cancelRegistration(id);
    toast.success('Registration cancelled');
    setRegisteredTab('all');
  };

  const filters = {
    category: { label: 'Category', options: CATEGORIES },
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-text">Campus Events</h1>
          <p className="text-ink-textMuted">Browse, search, and register for university events.</p>
        </div>
        <Link to="/student/dashboard">
          <Button variant="ghost" size="sm"><ArrowLeftIcon /> Back</Button>
        </Link>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex-1 max-w-md">
          <SearchBar value={search} onChange={setSearch} placeholder="Search events by name or venue..." />
        </div>
        <div className="flex gap-2">
          <FilterButton open={filterOpen} onOpen={() => setFilterOpen(true)} />
          <Button
            variant={registeredTab === 'registered' ? 'brand' : 'ghost'}
            size="sm"
            onClick={() => setRegisteredTab('registered')}
          >
            <Ticket className="w-4 h-4 mr-1" /> My Registrations
          </Button>
        </div>
      </div>

      <FilterPanel
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApply={(vals) => { setCategory(vals.category || ''); setFilterOpen(false); }}
        filters={filters}
        currentFilters={{ category }}
      />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full">
            <EmptyStateEvents title="No events found" />
          </div>
        ) : (
          filtered.map((e) => (
            <EventCard key={e.id} event={e} registeredTab={registeredTab} onRegister={(id) => handleRegister(id)} onCancel={(id) => handleCancel(id)} />
          ))
        )}
      </div>

      {registeredTab === 'all' && filtered.some((e) => e.registered) && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-ink-text">Your Digital Passes</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.filter((e) => e.registered).map((e) => (
              <EventPass key={e.id} event={e} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ArrowLeftIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>;
}

function EmptyStateEvents({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-xl bg-ink-surface border border-ink-border flex items-center justify-center mb-4">
        <Calendar className="w-8 h-8 text-ink-textMuted" />
      </div>
      <h3 className="text-lg font-semibold text-ink-text">{title}</h3>
    </div>
  );
}

interface EventCardProps {
  event: any;
  registeredTab: 'all' | 'registered';
  onRegister: (id: number) => void;
  onCancel: (id: number) => void;
}

function EventCard({ event, registeredTab, onRegister, onCancel }: EventCardProps) {
  const navigate = (p: string) => { /* handled via link */ };
  return (
    <Card className="card-hover">
      <div className="h-40 relative overflow-hidden">
        <img src={event.poster} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute top-2 left-2">
          <Badge variant="brand">{event.category}</Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink-bg/90 to-transparent">
          <p className="font-semibold text-ink-text">{event.title}</p>
          <p className="text-xs text-ink-textMuted">{event.date} &bull; {event.time}</p>
        </div>
      </div>
      <CardBody className="p-4">
        <div className="flex items-center justify-between text-xs text-ink-textMuted mb-3">
          <span><MapPin className="w-3 h-3 mr-1" /> {event.venue}</span>
          <StatusBadge status={event.status} />
        </div>
        <div className="flex gap-2">
          {event.registered ? (
            <Button variant="ghost" size="sm" onClick={() => onCancel(event.id)} className="flex-1">
              <Clock className="w-3 h-3 mr-1" /> Cancel
            </Button>
          ) : (
            <Button variant="brand" size="sm" onClick={() => onRegister(event.id)} className="flex-1">
              <Ticket className="w-3 h-3 mr-1" /> Register
            </Button>
          )}
          <Link to={`/student/events/${event.id}`} className="flex-1 text-center text-xs text-brand-300 hover:underline">
            Details
          </Link>
        </div>
      </CardBody>
    </Card>
  );
}

function EventPass({ event }: { event: any }) {
  return (
    <Card className="p-4 border-brand-500/20 bg-brand-500/5 relative overflow-hidden">
      <div className="absolute top-2 right-2">
        <Badge variant="brand">DIGITAL PASS</Badge>
      </div>
      <div className="flex items-center gap-4 mt-2">
        <div className="w-12 h-12 rounded-lg bg-ink-card border border-ink-border flex items-center justify-center">
          <Ticket className="w-6 h-6 text-brand-300" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-ink-text">{event.title}</p>
          <p className="text-xs text-ink-textMuted">{event.date} &bull; {event.time}</p>
          <p className="text-xs text-ink-textMuted">{event.venue}</p>
        </div>
      </div>
      <div className="mt-4 border-t border-brand-500/20 pt-2">
        <p className="text-[10px] text-brand-300 font-mono">GMU-EVT-{String(event.id).padStart(4, '0')}</p>
      </div>
    </Card>
  );
}
