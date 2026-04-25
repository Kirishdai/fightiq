import { Event } from '@/app/types';

/**
 * SAMPLE DATA FOR DEVELOPMENT
 * This mock event data is for development and testing purposes only.
 * It will be replaced with real API/database data in production.
 */

export const events: Event[] = [
  {
    id: '1',
    name: 'Championship Clash 2024',
    date: new Date('2024-06-15'),
    location: 'Madison Square Garden, New York',
    description: 'The biggest fight of the year featuring the top heavyweight contenders.',
    matches: ['1', '2'],
    image: '/images/event-placeholder.svg',
    status: 'upcoming',
  },
  {
    id: '2',
    name: 'Rise of Champions',
    date: new Date('2024-05-20'),
    location: 'O2 Arena, London',
    description: 'An exciting event featuring rising stars in multiple weight classes.',
    matches: ['3', '4'],
    image: '/images/event-placeholder.svg',
    status: 'upcoming',
  },
  {
    id: '3',
    name: 'Legacy Series',
    date: new Date('2024-04-10'),
    location: 'Tokyo Dome, Japan',
    description: 'International fighters compete for glory and ranking points.',
    matches: ['5'],
    image: '/images/event-placeholder.svg',
    status: 'completed',
  },
];
