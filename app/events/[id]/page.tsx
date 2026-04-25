'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { SafeImage } from '@/app/components/SafeImage';
import { events } from '@/data/events';
import { matches } from '@/data/matches';
import { fighters } from '@/data/fighters';

export default function EventDetail() {
  const params = useParams();
  const eventId = params.id as string;

  const event = events.find(e => e.id === eventId);
  const eventMatches = event ? matches.filter(m => event.matches.includes(m.id)) : [];

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Event Not Found</h1>
          <Link href="/events" className="text-red-400 hover:text-red-300 font-bold transition">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const statusStyles = {
    upcoming: 'bg-blue-900/40 text-blue-300 border border-blue-700/50',
    live: 'bg-red-900/40 text-red-300 border border-red-700/50 animate-pulse',
    completed: 'bg-slate-700/40 text-gray-300 border border-slate-600/50',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Link */}
        <Link href="/events" className="text-red-400 hover:text-red-300 font-bold mb-8 inline-flex items-center gap-2 transition">
          ← Back to Events
        </Link>

        {/* Event Header */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 mb-8">
          <div className="relative h-80 w-full bg-slate-700">
            <SafeImage
              src={event.image}
              fallbackSrc="/images/event-placeholder.svg"
              alt={event.name}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="p-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1">
                <h1 className="text-5xl font-black text-white">{event.name}</h1>
                <p className="text-2xl text-gray-300 mt-3">{event.location}</p>
              </div>
              <span className={`text-sm font-bold px-6 py-3 rounded-lg whitespace-nowrap ${statusStyles[event.status]}`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </span>
            </div>

            {/* Event Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-700/50 border border-slate-600 p-5 rounded-lg">
                <p className="text-sm text-gray-400">Event Date</p>
                <p className="text-2xl font-black text-white mt-2">
                  {event.date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600 p-5 rounded-lg">
                <p className="text-sm text-gray-400">Total Matches</p>
                <p className="text-2xl font-black text-red-400 mt-2">
                  {event.matches.length}
                </p>
              </div>
            </div>

            {/* Description */}
            {event.description && (
              <div className="bg-blue-900/30 border border-blue-700/50 p-5 rounded-lg">
                <p className="text-white text-lg leading-relaxed">{event.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Matches */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-8">
          <h2 className="text-3xl font-black text-white mb-8">Matchups</h2>
          {eventMatches.length > 0 ? (
            <div className="space-y-4">
              {eventMatches.map(match => {
                const fighter1 = fighters.find(f => f.id === match.fighter1_id);
                const fighter2 = fighters.find(f => f.id === match.fighter2_id);
                const winner = match.winner_id ? fighters.find(f => f.id === match.winner_id) : null;

                return (
                  <div
                    key={match.id}
                    className="p-6 border border-slate-600 rounded-lg hover:bg-slate-700/30 hover:border-red-500/50 transition-all"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex-1 min-w-[200px]">
                        <div className="flex items-center gap-3 flex-wrap">
                          <Link href={`/fighters/${fighter1?.id}`} className="text-red-400 hover:text-red-300 font-black text-lg transition">
                            {fighter1?.name}
                          </Link>
                          <span className="text-gray-500 font-black">vs</span>
                          <Link href={`/fighters/${fighter2?.id}`} className="text-red-400 hover:text-red-300 font-black text-lg transition">
                            {fighter2?.name}
                          </Link>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">
                          Round {match.round || 'TBD'} • {match.duration || 'TBD'}
                        </p>
                      </div>
                      <div className="text-right">
                        {match.status === 'completed' && winner ? (
                          <div>
                            <p className="text-sm text-gray-400 mb-1">Winner</p>
                            <p className="font-black text-green-400 text-lg">{winner.name}</p>
                          </div>
                        ) : (
                          <span className={`px-4 py-2 rounded-lg text-sm font-black inline-block ${
                            match.status === 'scheduled' ? 'bg-blue-900/40 text-blue-300 border border-blue-700/50' : 'bg-slate-700/40 text-gray-300 border border-slate-600/50'
                          }`}>
                            {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-400 text-lg">No matches for this event</p>
          )}
        </div>
      </div>
    </div>
  );
}
