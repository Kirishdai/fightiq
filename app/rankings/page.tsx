'use client';

import { useMemo, useState } from 'react';
import { oneRankings, type RankingPromotion, ufcRankings } from '@/data/rankings';

export default function RankingsPage() {
  const [promotion, setPromotion] = useState<RankingPromotion>('UFC');

  const rows = useMemo(
    () => (promotion === 'UFC' ? ufcRankings : oneRankings),
    [promotion],
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white">Rankings</h1>
          <p className="text-gray-400 mt-3">Mock promotion leaderboards — for UI development only</p>
        </div>

        <div className="mb-8 flex gap-2 flex-wrap">
          {(['UFC', 'ONE Championship'] as const).map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setPromotion(p)}
              className={`px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                promotion === p
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/50'
                  : 'bg-slate-800/60 text-gray-300 border border-slate-700 hover:border-red-500/50 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl overflow-hidden backdrop-blur">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
                <tr>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Rank</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Fighter</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Promotion</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Division</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Record</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Country</th>
                  <th className="px-4 py-4 text-left text-xs font-black text-red-400 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {rows.map(row => (
                  <tr key={`${row.promotion}-${row.rank}-${row.fighterName}`} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-black text-white tabular-nums">{row.rank}</td>
                    <td className="px-4 py-3 text-sm text-white font-semibold">{row.fighterName}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{row.promotion}</td>
                    <td className="px-4 py-3 text-sm text-blue-300">{row.division}</td>
                    <td className="px-4 py-3 text-sm text-gray-200 font-mono">{row.record}</td>
                    <td className="px-4 py-3 text-sm text-gray-400">{row.country}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          row.status === 'Champion'
                            ? 'bg-yellow-900/40 text-yellow-300 border border-yellow-700/50'
                            : 'bg-slate-700/40 text-gray-300 border border-slate-600/50'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
