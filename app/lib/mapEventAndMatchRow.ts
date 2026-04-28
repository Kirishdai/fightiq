import type { Event, Match } from '@/app/types';

function pick(row: Record<string, unknown>, camel: string, snake: string): unknown {
  if (row[camel] !== undefined && row[camel] !== null) return row[camel];
  if (row[snake] !== undefined && row[snake] !== null) return row[snake];
  return undefined;
}

function str(v: unknown, defaultValue = ''): string {
  if (v === undefined || v === null) return defaultValue;
  return String(v);
}

const EVENT_STATUSES: Event['status'][] = ['upcoming', 'live', 'completed'];
const MATCH_STATUSES: Match['status'][] = ['scheduled', 'completed', 'cancelled'];

function asEventStatus(s: string): Event['status'] {
  return (EVENT_STATUSES as string[]).includes(s) ? (s as Event['status']) : 'upcoming';
}

function asMatchStatus(s: string): Match['status'] {
  return (MATCH_STATUSES as string[]).includes(s) ? (s as Match['status']) : 'scheduled';
}

function parseStringArray(v: unknown): string[] {
  if (Array.isArray(v)) {
    return v.map(x => String(x));
  }
  if (v === null || v === undefined) {
    return [];
  }
  return [];
}

function parseDate(v: unknown): Date {
  if (v instanceof Date) return v;
  const s = str(v, '');
  return s ? new Date(s) : new Date(0);
}

export function mapEventRow(row: Record<string, unknown>): Event {
  const matchIds = parseStringArray(pick(row, 'matches', 'match_ids'));
  const descRaw = pick(row, 'description', 'description');
  return {
    id: str(pick(row, 'id', 'id')),
    name: str(pick(row, 'name', 'name'), 'Event'),
    date: parseDate(pick(row, 'date', 'date')),
    location: str(pick(row, 'location', 'location'), ''),
    description: descRaw != null && String(descRaw).trim() !== '' ? str(descRaw) : undefined,
    matches: matchIds,
    image: str(pick(row, 'image', 'image'), '/images/event-placeholder.svg'),
    status: asEventStatus(str(pick(row, 'status', 'status'), 'upcoming')),
  };
}

export function mapMatchRow(row: Record<string, unknown>): Match {
  return {
    id: str(pick(row, 'id', 'id')),
    fighter1_id: str(pick(row, 'fighter1Id', 'fighter1_id'), ''),
    fighter2_id: str(pick(row, 'fighter2Id', 'fighter2_id'), ''),
    winner_id: (() => {
      const w = pick(row, 'winnerId', 'winner_id');
      if (w === null || w === undefined || w === '') return undefined;
      return str(w);
    })(),
    date: parseDate(pick(row, 'date', 'date')),
    venue: str(pick(row, 'venue', 'venue'), ''),
    status: asMatchStatus(str(pick(row, 'status', 'status'), 'scheduled')),
    round: (() => {
      const r = pick(row, 'round', 'round');
      if (r === null || r === undefined || r === '') return undefined;
      const n = Number(r);
      return Number.isFinite(n) ? n : undefined;
    })(),
    duration: (() => {
      const d = pick(row, 'duration', 'duration');
      if (d === null || d === undefined || d === '') return undefined;
      return str(d);
    })(),
  };
}
