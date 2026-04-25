'use client';

import Link from 'next/link';
import { SafeImage } from '@/app/components/SafeImage';
import { Event } from '@/app/types';

interface EventCardProps {
  event: Event;
  priority?: boolean;
}

export function EventCard({ event, priority = false }: EventCardProps) {
  const statusStyles = {
    upcoming: 'bg-blue-900/40 text-blue-300 border border-blue-700/50',
    live: 'bg-red-900/40 text-red-300 border border-red-700/50 animate-pulse',
    completed: 'bg-slate-700/40 text-gray-300 border border-slate-600/50',
  };

  return (
    <Link href={`/events/${event.id}`}>
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-slate-700 hover:border-red-500/50 group">
        <div className="relative h-48 w-full bg-slate-700 overflow-hidden">
          <SafeImage
            src={event.image}
            fallbackSrc="/images/event-placeholder.svg"
            alt={event.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-bold text-lg text-white flex-1 line-clamp-2">{event.name}</h3>
          </div>
          
          <p className="text-sm text-gray-300 mb-3">{event.location}</p>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Date</span>
              <span className="text-gray-200 font-semibold">
                {event.date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Matches</span>
              <span className="text-blue-300 font-semibold">{event.matches.length}</span>
            </div>
          </div>

          {event.description && (
            <p className="text-xs text-gray-400 line-clamp-2 mb-4">{event.description}</p>
          )}

          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold px-3 py-1.5 rounded ${statusStyles[event.status]}`}>
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
