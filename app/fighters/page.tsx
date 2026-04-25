'use client';

import { FighterCard } from '@/app/components/FighterCard';
import { fighters } from '@/data/fighters';
import { useMemo, useState } from 'react';
import type { Fighter } from '@/app/types';

const FILTERS: Array<'All' | 'UFC' | 'ONE Championship' | Fighter['division']> = [
  'All',
  'UFC',
  'ONE Championship',
  'Flyweight',
  'Bantamweight',
  'Featherweight',
  'Lightweight',
  'Welterweight',
  'Middleweight',
  'Light Heavyweight',
  'Heavyweight',
];

function matchesFilter(fighter: Fighter, active: (typeof FILTERS)[number]): boolean {
  if (active === 'All') return true;
  if (active === 'UFC') return fighter.promotion === 'UFC';
  if (active === 'ONE Championship') return fighter.promotion === 'ONE Championship';
  return fighter.division === active;
}

/** Trim, lowercase, and collapse internal whitespace for reliable full-name matching. */
function normalizeSearchText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function matchesSearch(fighter: Fighter, query: string): boolean {
  const q = normalizeSearchText(query);
  if (!q) return true;

  const fullName = normalizeSearchText(fighter.name);
  const nick = fighter.nickname ? normalizeSearchText(fighter.nickname) : '';

  return fullName.includes(q) || (nick.length > 0 && nick.includes(q));
}

export default function FightersPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');
  const [search, setSearch] = useState('');

  const filteredFighters = useMemo(() => {
    return fighters.filter(
      f => matchesFilter(f, activeFilter) && matchesSearch(f, search),
    );
  }, [activeFilter, search]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white">Elite Fighters</h1>
          <p className="text-gray-400 mt-3">Explore top-ranked MMA athletes across all weight divisions</p>
        </div>

        <div className="mb-6">
          <label htmlFor="fighter-search" className="sr-only">
            Search fighters by name
          </label>
          <input
            id="fighter-search"
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by fighter name…"
            className="w-full max-w-md rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/40"
          />
        </div>

        {/* Filter Section */}
        <div className="mb-10 flex gap-2 flex-wrap">
          {FILTERS.map(filter => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/50'
                  : 'bg-slate-800/60 text-gray-300 border border-slate-700 hover:border-red-500/50 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Fighters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFighters.map((fighter, index) => (
            <FighterCard
              key={fighter.id}
              fighter={fighter}
              priority={index < 3}
            />
          ))}
        </div>

        {filteredFighters.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No fighters match your search and filters</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-red-500">{fighters.length}</p>
            <p className="text-gray-400 mt-2">Total Fighters</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-blue-500">{new Set(fighters.map(f => f.division)).size}</p>
            <p className="text-gray-400 mt-2">Weight Divisions</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-green-500">{new Set(fighters.map(f => f.promotion)).size}</p>
            <p className="text-gray-400 mt-2">Promotions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
