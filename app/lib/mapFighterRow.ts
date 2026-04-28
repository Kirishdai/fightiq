import type { Fighter } from '@/app/types';

const DIVISIONS: readonly Fighter['division'][] = [
  'Flyweight',
  'Bantamweight',
  'Featherweight',
  'Lightweight',
  'Welterweight',
  'Middleweight',
  'Light Heavyweight',
  'Heavyweight',
] as const;

const PROMOTIONS: readonly Fighter['promotion'][] = ['UFC', 'ONE Championship', 'Bellator', 'PFL'] as const;

const STYLES: readonly Fighter['style'][] = [
  'Striker',
  'Grappler',
  'Balanced',
  'Ground & Pound',
] as const;

function pick(row: Record<string, unknown>, camel: string, snake: string): unknown {
  if (row[camel] !== undefined && row[camel] !== null) return row[camel];
  if (row[snake] !== undefined && row[snake] !== null) return row[snake];
  return undefined;
}

function num(v: unknown, defaultValue = 0): number {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return defaultValue;
}

function optNum(v: unknown): number | undefined {
  if (v === undefined || v === null) return undefined;
  const n = num(v, NaN);
  return Number.isNaN(n) ? undefined : n;
}

function str(v: unknown, defaultValue = ''): string {
  if (v === undefined || v === null) return defaultValue;
  return String(v);
}

function asUnion<T extends string>(v: unknown, allowed: readonly T[], fallback: T): T {
  const s = str(v, fallback);
  return (allowed as readonly string[]).includes(s) ? (s as T) : fallback;
}

const PLACEHOLDER = '/images/fighter-placeholder.svg';

/**
 * `next/image` + nested routes: paths without a leading `/` break (e.g. `images/...` on `/fighters/1`
 * becomes `/fighters/images/...`). Full Supabase Storage URLs are passed through unchanged.
 */
function normalizeFighterImageUrl(v: string): string {
  const trimmed = v.trim();
  if (!trimmed) return PLACEHOLDER;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\/+/, '')}`;
}

/**
 * Map a Supabase/PostgREST `fighters` row to the app `Fighter` type.
 * Supports both camelCase and snake_case column names.
 */
export function mapFighterRow(row: Record<string, unknown>): Fighter {
  const id = str(pick(row, 'id', 'id'), '');
  const name = str(pick(row, 'name', 'name'), 'Unknown');
  const nicknameRaw = pick(row, 'nickname', 'nickname');
  const imageRaw = pick(row, 'image', 'image');
  const image = normalizeFighterImageUrl(
    imageRaw !== undefined && imageRaw !== null ? str(imageRaw) : '',
  );
  const bioRaw = pick(row, 'bio', 'bio');
  const createdRaw = pick(row, 'createdAt', 'created_at');
  const createdAt =
    createdRaw instanceof Date
      ? createdRaw
      : new Date(createdRaw ? str(createdRaw) : Date.now());

  const f: Fighter = {
    id,
    name,
    nickname: nicknameRaw !== undefined && nicknameRaw !== null ? str(nicknameRaw) : undefined,
    rating: num(pick(row, 'rating', 'rating'), 0),
    wins: num(pick(row, 'wins', 'wins'), 0),
    losses: num(pick(row, 'losses', 'losses'), 0),
    draws: num(pick(row, 'draws', 'draws'), 0),
    division: asUnion(pick(row, 'division', 'division'), DIVISIONS, 'Lightweight'),
    promotion: asUnion(pick(row, 'promotion', 'promotion'), PROMOTIONS, 'UFC'),
    nationality: str(pick(row, 'nationality', 'nationality'), '—'),
    image,
    bio: bioRaw !== undefined && bioRaw !== null && str(bioRaw) !== '' ? str(bioRaw) : undefined,
    style: asUnion(pick(row, 'style', 'style'), STYLES, 'Balanced'),
    winPercentage: num(pick(row, 'winPercentage', 'win_percentage'), 0),
    createdAt,
  };

  const ssl = optNum(pick(row, 'sigStrikesLandedPer15', 'sig_strikes_landed_per_15'));
  const ssa = optNum(pick(row, 'sigStrikeAccuracy', 'sig_strike_accuracy'));
  const tda = optNum(pick(row, 'takedownAverage', 'takedown_average'));
  const tdd = optNum(pick(row, 'takedownDefense', 'takedown_defense'));

  if (ssl !== undefined) f.sigStrikesLandedPer15 = ssl;
  if (ssa !== undefined) f.sigStrikeAccuracy = ssa;
  if (tda !== undefined) f.takedownAverage = tda;
  if (tdd !== undefined) f.takedownDefense = tdd;

  return f;
}
