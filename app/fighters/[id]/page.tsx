'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { SafeImage } from '@/app/components/SafeImage';
import { fighters } from '@/data/fighters';
import { matches } from '@/data/matches';

export default function FighterDetail() {
  const params = useParams();
  const fighterId = params.id as string;

  const fighter = fighters.find(f => f.id === fighterId);
  const fighterMatches = matches.filter(m => m.fighter1_id === fighterId || m.fighter2_id === fighterId);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Link */}
        <Link href="/fighters" className="text-red-400 hover:text-red-300 font-bold mb-8 inline-flex items-center gap-2 transition">
          ← Back to Fighters
        </Link>

        {/* Fighter Header */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
            {/* Fighter Image */}
            <div className="md:col-span-1">
              <div className="relative h-96 w-full bg-slate-700 rounded-xl overflow-hidden border border-slate-600">
                <SafeImage
                  src={fighter.image}
                  fallbackSrc="/images/fighter-placeholder.svg"
                  alt={fighter.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Fighter Info */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <h1 className="text-5xl font-black text-white">{fighter.name}</h1>
                {fighter.nickname && (
                  <p className="text-2xl text-red-400 italic mt-2">&quot;{fighter.nickname}&quot;</p>
                )}
              </div>

              {/* Promotions and Division */}
              <div className="flex gap-3 mb-8 flex-wrap">
                <span className="bg-red-900/40 text-red-300 px-4 py-2 rounded-lg font-bold border border-red-700/50 text-lg">
                  {fighter.promotion}
                </span>
                <span className="bg-blue-900/40 text-blue-300 px-4 py-2 rounded-lg font-bold border border-blue-700/50 text-lg">
                  {fighter.division}
                </span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-yellow-900/30 border border-yellow-700/50 p-5 rounded-lg">
                  <p className="text-sm text-gray-300">Rating</p>
                  <p className="text-4xl font-black text-yellow-400 mt-1">★ {fighter.rating.toFixed(1)}</p>
                </div>
                <div className="bg-green-900/30 border border-green-700/50 p-5 rounded-lg">
                  <p className="text-sm text-gray-300">Win %</p>
                  <p className="text-4xl font-black text-green-400 mt-1">{fighter.winPercentage.toFixed(1)}%</p>
                </div>
                <div className="bg-purple-900/30 border border-purple-700/50 p-5 rounded-lg">
                  <p className="text-sm text-gray-300">Style</p>
                  <p className="text-2xl font-black text-purple-300 mt-1">{fighter.style}</p>
                </div>
                <div className="bg-cyan-900/30 border border-cyan-700/50 p-5 rounded-lg">
                  <p className="text-sm text-gray-300">Country</p>
                  <p className="text-2xl font-black text-cyan-300 mt-1">{fighter.nationality}</p>
                </div>
              </div>

              {/* Record */}
              <div className="flex gap-4 mb-8">
                <div className="bg-green-900/40 text-green-300 px-6 py-3 rounded-lg font-black text-lg border border-green-700/50">
                  {fighter.wins} Wins
                </div>
                <div className="bg-red-900/40 text-red-300 px-6 py-3 rounded-lg font-black text-lg border border-red-700/50">
                  {fighter.losses} Losses
                </div>
                <div className="bg-slate-700/40 text-gray-300 px-6 py-3 rounded-lg font-black text-lg border border-slate-600/50">
                  {fighter.draws} Draws
                </div>
              </div>

              {/* Bio */}
              {fighter.bio && (
                <div className="bg-slate-700/30 border border-slate-600 p-5 rounded-lg">
                  <p className="text-gray-200 leading-relaxed text-lg">{fighter.bio}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Match History */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-8">
          <h2 className="text-3xl font-black text-white mb-8">Match History</h2>
          {fighterMatches.length > 0 ? (
            <div className="space-y-4">
              {fighterMatches.map(match => {
                const opponent = fighters.find(f => f.id === (match.fighter1_id === fighterId ? match.fighter2_id : match.fighter1_id));
                const isWinner = match.winner_id === fighterId;

                return (
                  <Link
                    key={match.id}
                    href={`/fighters/${opponent?.id}`}
                    className="block p-5 border border-slate-600 rounded-lg hover:bg-slate-700/30 hover:border-red-500/50 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-black text-white text-lg">vs {opponent?.name}</p>
                        <p className="text-sm text-gray-400 mt-1">
                          {match.date.toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })} • {match.venue}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`px-4 py-2 rounded-lg text-sm font-black inline-block ${
                          isWinner ? 'bg-green-900/40 text-green-300 border border-green-700/50' : match.status === 'completed' ? 'bg-red-900/40 text-red-300 border border-red-700/50' : 'bg-blue-900/40 text-blue-300 border border-blue-700/50'
                        }`}>
                          {match.status === 'completed' ? (isWinner ? 'Won' : 'Lost') : 'Scheduled'}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-400 text-lg">No match history available</p>
          )}
        </div>
      </div>
    </div>
  );
}
