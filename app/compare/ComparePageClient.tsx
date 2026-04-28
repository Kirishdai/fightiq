'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Fighter } from '@/app/types';

function formatRecord(f: Fighter) {
  return `${f.wins}-${f.losses}-${f.draws}`;
}

function stat(f: Fighter | undefined, key: keyof Fighter): string {
  if (!f) return '—';
  const v = f[key];
  if (v === undefined || v === null) return '—';
  if (typeof v === 'number') {
    if (key === 'sigStrikeAccuracy' || key === 'takedownDefense' || key === 'winPercentage') {
      return `${v.toFixed(1)}%`;
    }
    if (key === 'takedownAverage' || key === 'sigStrikesLandedPer15') {
      return v.toFixed(1);
    }
  }
  return String(v);
}

type Props = { fighters: Fighter[] };

export function ComparePageClient({ fighters }: Props) {
  const [idA, setIdA] = useState(fighters[0]?.id ?? '');
  const [idB, setIdB] = useState(fighters[1]?.id ?? fighters[0]?.id ?? '');

  const fighterA = useMemo(() => fighters.find(f => f.id === idA), [fighters, idA]);
  const fighterB = useMemo(() => fighters.find(f => f.id === idB), [fighters, idB]);

  const rows: { label: string; key: keyof Fighter }[] = [
    { label: 'Win %', key: 'winPercentage' },
    { label: 'Sig. strikes landed / 15 min', key: 'sigStrikesLandedPer15' },
    { label: 'Sig. strike accuracy', key: 'sigStrikeAccuracy' },
    { label: 'Takedown avg. / 15 min', key: 'takedownAverage' },
    { label: 'Takedown defense', key: 'takedownDefense' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white">Compare Fighters</h1>
          <p className="text-gray-400 mt-3">Side-by-side stats from FightIQ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <label htmlFor="compare-a" className="block text-sm font-semibold text-gray-300 mb-2">
              Fighter A
            </label>
            <select
              id="compare-a"
              value={idA}
              onChange={e => setIdA(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-red-500/60"
            >
              {fighters.map(f => (
                <option key={f.id} value={f.id}>
                  {f.name} — {f.promotion}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="compare-b" className="block text-sm font-semibold text-gray-300 mb-2">
              Fighter B
            </label>
            <select
              id="compare-b"
              value={idB}
              onChange={e => setIdB(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-red-500/60"
            >
              {fighters.map(f => (
                <option key={f.id} value={f.id}>
                  {f.name} — {f.promotion}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl overflow-hidden backdrop-blur mb-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400 w-1/3">Stat</th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400 w-1/3">
                    {fighterA ? (
                      <Link href={`/fighters/${fighterA.id}`} className="hover:text-red-300 transition">
                        {fighterA.name}
                      </Link>
                    ) : (
                      '—'
                    )}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400 w-1/3">
                    {fighterB ? (
                      <Link href={`/fighters/${fighterB.id}`} className="hover:text-red-300 transition">
                        {fighterB.name}
                      </Link>
                    ) : (
                      '—'
                    )}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-300 font-semibold">Promotion</td>
                  <td className="px-6 py-4 text-sm text-white">{fighterA?.promotion ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-white">{fighterB?.promotion ?? '—'}</td>
                </tr>
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-300 font-semibold">Division</td>
                  <td className="px-6 py-4 text-sm text-white">{fighterA?.division ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-white">{fighterB?.division ?? '—'}</td>
                </tr>
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-300 font-semibold">Rating</td>
                  <td className="px-6 py-4 text-sm text-yellow-400 font-bold">{fighterA ? `★ ${fighterA.rating.toFixed(1)}` : '—'}</td>
                  <td className="px-6 py-4 text-sm text-yellow-400 font-bold">{fighterB ? `★ ${fighterB.rating.toFixed(1)}` : '—'}</td>
                </tr>
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-300 font-semibold">Record</td>
                  <td className="px-6 py-4 text-sm text-white font-semibold">{fighterA ? formatRecord(fighterA) : '—'}</td>
                  <td className="px-6 py-4 text-sm text-white font-semibold">{fighterB ? formatRecord(fighterB) : '—'}</td>
                </tr>
                {rows.map(row => (
                  <tr key={row.label} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-300 font-semibold">{row.label}</td>
                    <td className="px-6 py-4 text-sm text-white font-semibold">{stat(fighterA, row.key)}</td>
                    <td className="px-6 py-4 text-sm text-white font-semibold">{stat(fighterB, row.key)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-center text-gray-500 text-sm">
          Optional advanced stats may be empty when not stored in the database.
        </p>
      </div>
    </div>
  );
}
