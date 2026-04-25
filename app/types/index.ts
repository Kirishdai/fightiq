export interface Fighter {
  id: string;
  name: string;
  nickname?: string;
  rating: number;
  wins: number;
  losses: number;
  draws: number;
  division: 'Flyweight' | 'Bantamweight' | 'Featherweight' | 'Lightweight' | 'Welterweight' | 'Middleweight' | 'Light Heavyweight' | 'Heavyweight';
  promotion: 'UFC' | 'ONE Championship' | 'Bellator' | 'PFL';
  nationality: string;
  image: string;
  bio?: string;
  style: 'Striker' | 'Grappler' | 'Balanced' | 'Ground & Pound';
  winPercentage: number;
  /** Mock striking / grappling stats for comparisons (per 15 min where noted). */
  sigStrikesLandedPer15?: number;
  sigStrikeAccuracy?: number;
  takedownAverage?: number;
  takedownDefense?: number;
  createdAt: Date;
}

export interface Match {
  id: string;
  fighter1_id: string;
  fighter2_id: string;
  winner_id?: string;
  date: Date;
  venue: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  round?: number;
  duration?: string;
}

export interface Event {
  id: string;
  name: string;
  date: Date;
  location: string;
  description?: string;
  matches: string[]; // match IDs
  image: string;
  status: 'upcoming' | 'live' | 'completed';
}

export interface User {
  id: string;
  username: string;
  email: string;
  favoriteFighters: string[]; // fighter IDs
  createdAt: Date;
}
