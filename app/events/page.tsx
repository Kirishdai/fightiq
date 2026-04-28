import { EventsPageClient } from './EventsPageClient';
import { getEvents } from '@/app/lib/getEvents';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  const events = await getEvents();
  return <EventsPageClient initialEvents={events} />;
}
