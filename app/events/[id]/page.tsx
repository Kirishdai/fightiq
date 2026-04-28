import Link from 'next/link';
import { getFighters } from '@/app/lib/getFighters';
import { getEventById } from '@/app/lib/getEvents';
import { getMatches } from '@/app/lib/getMatches';
import { EventDetailClient } from './EventDetailClient';

export const dynamic = 'force-dynamic';

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: eventId } = await params;
  const [event, fighters, allMatches] = await Promise.all([
    getEventById(eventId),
    getFighters(),
    getMatches(),
  ]);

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

  const eventMatches = allMatches.filter(m => event.matches.includes(m.id));

  return <EventDetailClient event={event} eventMatches={eventMatches} fighters={fighters} />;
}
