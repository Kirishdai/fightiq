'use client';

import Link from 'next/link';
import { FighterCard } from '@/app/components/FighterCard';
import { EventCard } from '@/app/components/EventCard';
import { fighters } from '@/data/fighters';
import { events } from '@/data/events';

export default function Home() {
  const topFighters = fighters.slice(0, 3);
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-black mb-4 text-white">
              Fight<span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">IQ</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-2">AI-Powered MMA Fighter Analytics</p>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Real-time fighter statistics, advanced analytics, and expert insights for serious fight fans. Powered by machine learning.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/fighters" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-3 rounded-lg font-bold transition-all duration-200 shadow-lg hover:shadow-red-500/50">
                Browse Fighters
              </Link>
              <Link href="/events" className="border-2 border-red-500 text-red-400 hover:bg-red-900/20 px-8 py-3 rounded-lg font-bold transition-all duration-200">
                View Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900/50 backdrop-blur border-y border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <p className="text-4xl font-black text-red-500">{fighters.length}+</p>
              <p className="text-gray-400 mt-2 text-sm">Elite Fighters</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-black text-blue-500">{events.length}</p>
              <p className="text-gray-400 mt-2 text-sm">Live Events</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-black text-green-500">500+</p>
              <p className="text-gray-400 mt-2 text-sm">Match Records</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-black text-purple-500">AI</p>
              <p className="text-gray-400 mt-2 text-sm">Analytics Engine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Fighters Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black text-white">Top Ranked Fighters</h2>
            <p className="text-gray-400 mt-2">Elite athletes across all weight divisions</p>
          </div>
          <Link href="/fighters" className="text-red-400 font-bold hover:text-red-300 transition flex items-center gap-2">
            View All <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topFighters.map((fighter, index) => (
            <FighterCard key={fighter.id} fighter={fighter} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black text-white">Upcoming Events</h2>
            <p className="text-gray-400 mt-2">Don&apos;t miss the action</p>
          </div>
          <Link href="/events" className="text-red-400 font-bold hover:text-red-300 transition flex items-center gap-2">
            View All <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <EventCard key={event.id} event={event} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-900/20 to-red-900/10 border-y border-red-900/30 py-16 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Get Advanced Analytics</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to FightIQ Pro for detailed fighter analytics, predictive models, and exclusive insights.
          </p>
          <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-red-500/50">
            Coming Soon
          </button>
        </div>
      </section>
    </div>
  );
}
