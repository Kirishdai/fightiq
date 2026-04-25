export type RankingPromotion = 'UFC' | 'ONE Championship';

export interface RankingRow {
  rank: number;
  fighterName: string;
  promotion: RankingPromotion;
  division: string;
  record: string;
  country: string;
  status: 'Champion' | 'Contender';
}

/**
 * Mock rankings for UI development only.
 */
export const ufcRankings: RankingRow[] = [
  { rank: 1, fighterName: 'Islam Makhachev', promotion: 'UFC', division: 'Lightweight', record: '25-1-0', country: 'Russia', status: 'Champion' },
  { rank: 2, fighterName: 'Jon Jones', promotion: 'UFC', division: 'Heavyweight', record: '27-1-0', country: 'USA', status: 'Champion' },
  { rank: 3, fighterName: 'Ilia Topuria', promotion: 'UFC', division: 'Featherweight', record: '15-0-0', country: 'Spain', status: 'Champion' },
  { rank: 4, fighterName: 'Alex Pereira', promotion: 'UFC', division: 'Middleweight', record: '12-2-0', country: 'Brazil', status: 'Champion' },
  { rank: 5, fighterName: 'Sean O\'Malley', promotion: 'UFC', division: 'Bantamweight', record: '18-1-0', country: 'USA', status: 'Champion' },
  { rank: 6, fighterName: 'Kamaru Usman', promotion: 'UFC', division: 'Welterweight', record: '20-3-0', country: 'Nigeria', status: 'Contender' },
  { rank: 7, fighterName: 'Jiri Prochazka', promotion: 'UFC', division: 'Light Heavyweight', record: '30-3-0', country: 'Czechia', status: 'Contender' },
  { rank: 8, fighterName: 'Tom Aspinall', promotion: 'UFC', division: 'Heavyweight', record: '15-3-0', country: 'UK', status: 'Contender' },
  { rank: 9, fighterName: 'Charles Oliveira', promotion: 'UFC', division: 'Lightweight', record: '34-10-0', country: 'Brazil', status: 'Contender' },
  { rank: 10, fighterName: 'Max Holloway', promotion: 'UFC', division: 'Featherweight', record: '26-7-0', country: 'USA', status: 'Contender' },
  { rank: 11, fighterName: 'Robert Whittaker', promotion: 'UFC', division: 'Middleweight', record: '25-7-0', country: 'Australia', status: 'Contender' },
  { rank: 12, fighterName: 'Merab Dvalishvili', promotion: 'UFC', division: 'Bantamweight', record: '18-4-0', country: 'Georgia', status: 'Contender' },
];

export const oneRankings: RankingRow[] = [
  { rank: 1, fighterName: 'Demetrious Johnson', promotion: 'ONE Championship', division: 'Flyweight', record: '32-4-1', country: 'USA', status: 'Champion' },
  { rank: 2, fighterName: 'Rodtang Jitmuangnon', promotion: 'ONE Championship', division: 'Lightweight', record: '24-2-0', country: 'Thailand', status: 'Champion' },
  { rank: 3, fighterName: 'Anatoly Malykhin', promotion: 'ONE Championship', division: 'Heavyweight', record: '13-0-0', country: 'Russia', status: 'Champion' },
  { rank: 4, fighterName: 'Christian Lee', promotion: 'ONE Championship', division: 'Lightweight', record: '17-4-0', country: 'USA', status: 'Contender' },
  { rank: 5, fighterName: 'Superlek Kiatmoo9', promotion: 'ONE Championship', division: 'Flyweight', record: '12-1-0', country: 'Thailand', status: 'Contender' },
  { rank: 6, fighterName: 'Reinier de Ridder', promotion: 'ONE Championship', division: 'Middleweight', record: '18-2-0', country: 'Netherlands', status: 'Contender' },
  { rank: 7, fighterName: 'Tang Kai', promotion: 'ONE Championship', division: 'Featherweight', record: '19-2-0', country: 'China', status: 'Contender' },
  { rank: 8, fighterName: 'Marcus Buchecha', promotion: 'ONE Championship', division: 'Heavyweight', record: '5-1-0', country: 'Brazil', status: 'Contender' },
];
