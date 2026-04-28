import { ComparePageClient } from './ComparePageClient';
import { getFighters } from '@/app/lib/getFighters';

export const dynamic = 'force-dynamic';

export default async function ComparePage() {
  const fighters = await getFighters();
  return <ComparePageClient fighters={fighters} />;
}
