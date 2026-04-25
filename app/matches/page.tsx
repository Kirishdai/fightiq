'use client';

import Link from 'next/link';
import { matches } from '@/data/matches';
import { fighters } from '@/data/fighters';

export default function MatchesPage() {
  const getFighterName = (fighterId: string) => {
    return fighters.find(f => f.id === fighterId)?.name || 'Unknown';
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-900/40 text-green-300 border border-green-700/50';
      case 'scheduled':
        return 'bg-blue-900/40 text-blue-300 border border-blue-700/50';
      case 'cancelled':
        return 'bg-red-900/40 text-red-300 border border-red-700/50';
      default:
        return 'bg-slate-700/40 text-gray-300 border border-slate-600/50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-white">Match Records</h1>
          <p className="text-gray-400 mt-3">Complete database of all MMA matchups and results</p>
        </div>

        {/* Matches Table */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl overflow-hidden backdrop-blur">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400">Fighter 1</th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400">Fighter 2</th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-black text-red-400">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {matches.map((match) => (
                  <tr key={match.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-white font-semibold">
                      <Link href={`/fighters/${match.fighter1_id}`} className="text-red-400 hover:text-red-300 transition">
                        {getFighterName(match.fighter1_id)}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-semibold">
                      <Link href={`/fighters/${match.fighter2_id}`} className="text-red-400 hover:text-red-300 transition">
                        {getFighterName(match.fighter2_id)}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {match.date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${getStatusStyles(match.status)}`}>
                        {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold">
                      {match.winner_id ? (
                        <span className="text-green-400">
                          {getFighterName(match.winner_id)} Won
                        </span>
                      ) : (
                        <span className="text-gray-500">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {matches.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No matches found</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-red-500">{matches.length}</p>
            <p className="text-gray-400 mt-2">Total Matches</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-green-500">{matches.filter(m => m.status === 'completed').length}</p>
            <p className="text-gray-400 mt-2">Completed</p>
          </div>
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
            <p className="text-3xl font-black text-blue-500">{matches.filter(m => m.status === 'scheduled').length}</p>
            <p className="text-gray-400 mt-2">Scheduled</p>
          </div>
        </div>
      </div>
    </div>
  );
}
