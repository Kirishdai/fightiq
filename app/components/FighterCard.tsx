'use client';

import Link from 'next/link';
import { SafeImage } from '@/app/components/SafeImage';
import { Fighter } from '@/app/types';

interface FighterCardProps {
  fighter: Fighter;
  priority?: boolean;
}

export function FighterCard({ fighter, priority = false }: FighterCardProps) {
  return (
    <Link href={`/fighters/${fighter.id}`}>
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-slate-700 hover:border-red-500/50 group">
        <div className="relative h-56 w-full bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 overflow-hidden">
          <SafeImage
            src={fighter.image}
            fallbackSrc="/images/fighter-placeholder.svg"
            alt={fighter.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        </div>
        <div className="p-5">
          <h3 className="font-bold text-xl text-white truncate">{fighter.name}</h3>
          {fighter.nickname && (
            <p className="text-xs text-red-400 italic mb-3">&quot;{fighter.nickname}&quot;</p>
          )}
          
          <div className="flex gap-2 mb-4 flex-wrap">
            <span className="text-xs bg-red-900/40 text-red-300 px-2 py-1 rounded border border-red-700/50">
              {fighter.promotion}
            </span>
            <span className="text-xs bg-blue-900/40 text-blue-300 px-2 py-1 rounded border border-blue-700/50">
              {fighter.division}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Rating</span>
              <span className="text-yellow-400 font-bold">★ {fighter.rating.toFixed(1)}</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Win %</span>
              <span className="text-green-400 font-bold">{fighter.winPercentage.toFixed(1)}%</span>
            </div>

            <div className="flex gap-2 text-xs">
              <div className="flex-1 bg-green-900/30 px-2 py-1.5 rounded border border-green-700/50">
                <span className="text-green-300 font-semibold">{fighter.wins}W</span>
              </div>
              <div className="flex-1 bg-red-900/30 px-2 py-1.5 rounded border border-red-700/50">
                <span className="text-red-300 font-semibold">{fighter.losses}L</span>
              </div>
              <div className="flex-1 bg-gray-700/30 px-2 py-1.5 rounded border border-gray-600/50">
                <span className="text-gray-300 font-semibold">{fighter.draws}D</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-700">
              <span className="text-gray-400">{fighter.nationality}</span>
              <span className="text-purple-400 font-semibold">{fighter.style}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
