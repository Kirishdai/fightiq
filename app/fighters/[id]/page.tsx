import Link from 'next/link';
import { getFighterById, getFighters } from '@/app/lib/getFighters';
import { getMatches } from '@/app/lib/getMatches';
import { FighterDetailClient } from './FighterDetailClient';

export const dynamic = 'force-dynamic';

export default async function FighterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [fighter, allFighters, matches] = await Promise.all([
    getFighterById(id),
    getFighters(),
    getMatches(),
  ]);

  if (!fighter) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Fighter Not Found</h1>
          <Link href="/fighters" className="text-red-400 hover:text-red-300 font-bold transition">
            Back to Fighters
          </Link>
        </div>
      </div>
    );
  }

  const fighterMatches = matches.filter(m => m.fighter1_id === id || m.fighter2_id === id);

  return (
    <FighterDetailClient
      fighter={fighter}
      fighterId={id}
      fighters={allFighters}
      fighterMatches={fighterMatches}
    />
  );
}
