import { Match } from '@/app/types';

/**
 * SAMPLE DATA FOR DEVELOPMENT
 * This mock match data is for development and testing purposes only.
 * Fighters are paired realistically within their weight classes.
 * This will be replaced with real API/database data in production.
 */

export const matches: Match[] = [
  {
    id: '1',
    fighter1_id: '1',
    fighter2_id: '6',
    winner_id: '1',
    date: new Date('2024-06-15'),
    venue: 'Madison Square Garden, New York',
    status: 'scheduled',
    round: 3,
    duration: '12:45',
  },
  {
    id: '2',
    fighter1_id: '2',
    fighter2_id: '7',
    date: new Date('2024-06-15'),
    venue: 'Madison Square Garden, New York',
    status: 'scheduled',
  },
  {
    id: '3',
    fighter1_id: '1',
    fighter2_id: '6',
    winner_id: '1',
    date: new Date('2024-05-20'),
    venue: 'O2 Arena, London',
    status: 'completed',
    round: 2,
    duration: '8:30',
  },
  {
    id: '4',
    fighter1_id: '8',
    fighter2_id: '3',
    winner_id: '8',
    date: new Date('2024-05-20'),
    venue: 'O2 Arena, London',
    status: 'completed',
    round: 1,
    duration: '5:15',
  },
  {
    id: '5',
    fighter1_id: '4',
    fighter2_id: '10',
    winner_id: '4',
    date: new Date('2024-04-10'),
    venue: 'Tokyo Dome, Japan',
    status: 'completed',
    round: 3,
    duration: '15:00',
  },
];
