'use client';

import { EventCard } from '@/app/components/EventCard';
import { useState } from 'react';
import type { Event } from '@/app/types';

type Props = { initialEvents: Event[] };

export function EventsPageClient({ initialEvents }: Props) {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredEvents = filterStatus === 'all'
    ? initialEvents
    : initialEvents.filter(e => e.status === filterStatus);

  const statuses = ['all', 'upcoming', 'live', 'completed'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white">Combat Events</h1>
          <p className="text-gray-400 mt-3">Live and upcoming MMA events from top promotions</p>
        </div>

        <div className="mb-10 flex gap-2 flex-wrap">
          {statuses.map(status => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                filterStatus === status
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/50'
                  : 'bg-slate-800/60 text-gray-300 border border-slate-700 hover:border-red-500/50 hover:text-white'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No events found</p>
          </div>
        )}
      </div>
    </div>
  );
}
