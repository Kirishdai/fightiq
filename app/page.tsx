import { HomePageClient } from '@/app/components/HomePageClient';
import { getFighters } from '@/app/lib/getFighters';
import { getEvents } from '@/app/lib/getEvents';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [fighters, events] = await Promise.all([getFighters(), getEvents()]);
  return <HomePageClient fighters={fighters} events={events} />;
}
