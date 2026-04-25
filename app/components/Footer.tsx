import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-slate-950 to-slate-900 text-white py-12 border-t border-red-900/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-black text-xl bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent mb-4">
              FightIQ
            </h3>
            <p className="text-gray-400 text-sm">
              AI-powered MMA fighter analytics. Real-time stats, expert insights, and predictive analytics for serious fight fans.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Platform</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/fighters" className="hover:text-red-400 transition">Fighters</Link></li>
              <li><Link href="/rankings" className="hover:text-red-400 transition">Rankings</Link></li>
              <li><Link href="/compare" className="hover:text-red-400 transition">Compare</Link></li>
              <li><Link href="/events" className="hover:text-red-400 transition">Events</Link></li>
              <li><Link href="/matches" className="hover:text-red-400 transition">Matches</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-red-400 transition">About</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Contact</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} FightIQ. AI-Powered MMA Analytics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
