import { FightersPageClient } from './FightersPageClient';
import { getFighters } from '@/app/lib/getFighters';

export const dynamic = 'force-dynamic';

export default async function FightersPage() {
  const fighters = await getFighters();
  return <FightersPageClient initialFighters={fighters} />;
}
