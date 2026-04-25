'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/fighters', label: 'Fighters' },
    { href: '/rankings', label: 'Rankings' },
    { href: '/compare', label: 'Compare' },
    { href: '/events', label: 'Events' },
    { href: '/matches', label: 'Matches' },
  ];

  return (
    <nav className="bg-gradient-to-r from-slate-950 to-slate-900 text-white shadow-2xl border-b border-red-900/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between gap-4 py-2 md:py-0 md:h-16">
          <Link href="/" className="font-black text-2xl sm:text-3xl shrink-0 bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent hover:from-red-400 hover:to-red-500 transition">
            FightIQ
          </Link>
          <ul className="flex items-center justify-end gap-4 sm:gap-6 md:gap-8 flex-wrap">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-base font-semibold transition-all duration-200 relative group ${
                    pathname === link.href
                      ? 'text-red-500'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300 ${pathname === link.href ? 'w-full' : ''}`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
