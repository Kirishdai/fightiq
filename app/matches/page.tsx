import { MatchesPageClient } from './MatchesPageClient';
import { getFighters } from '@/app/lib/getFighters';
import { getMatches } from '@/app/lib/getMatches';

export const dynamic = 'force-dynamic';

export default async function MatchesPage() {
  const [fighters, matches] = await Promise.all([getFighters(), getMatches()]);
  return <MatchesPageClient fighters={fighters} matches={matches} />;
}
