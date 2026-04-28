/**
 * Uploads public images to Supabase Storage bucket `ufc` and upserts
 * `fighters`, `events`, and `matches` from `data/*.ts`.
 *
 * Uploads:
 *   - public/images/fighters/*.svg  -> ufc/fighters/<file>
 *   - public/images/fighter-placeholder.svg  -> ufc/placeholders/...
 *   - public/images/event-placeholder.svg  -> ufc/placeholders/event-placeholder.svg
 *   - public/images/events/*  (if folder exists)  -> ufc/events/<file>
 *
 * Required env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 *
 * SQL (run in Supabase in order):
 *   supabase/migrations/20260427120000_ufc_bucket_and_fighters.sql
 *   supabase/migrations/20260427120100_events_and_matches.sql
 *
 * Run: npm run db:migrate
 */

import { createClient } from '@supabase/supabase-js';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { config } from 'dotenv';

import { events } from '../data/events';
import { fighters } from '../data/fighters';
import { matches } from '../data/matches';
import type { Event, Fighter, Match } from '../app/types';

const ROOT = process.cwd();

config({ path: join(ROOT, '.env.local') });
config({ path: join(ROOT, '.env') });

const BUCKET = 'ufc';
const FIGHTERS_PREFIX = 'fighters';
const EVENTS_PREFIX = 'events';

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing ${name}. Add it to .env.local`);
  }
  return v;
}

function supabaseAdmin() {
  const url = requireEnv('NEXT_PUBLIC_SUPABASE_URL');
  const key = requireEnv('SUPABASE_SERVICE_ROLE_KEY');
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

type AdminClient = ReturnType<typeof supabaseAdmin>;

async function ensureBucket(client: AdminClient) {
  const { data: buckets, error: listErr } = await client.storage.listBuckets();
  if (listErr) throw listErr;

  if (!buckets?.some(b => b.id === BUCKET || b.name === BUCKET)) {
    const { error } = await client.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: 5 * 1024 * 1024,
      allowedMimeTypes: ['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp', 'image/gif'],
    });
    if (error) throw error;
    console.log(`Created storage bucket "${BUCKET}"`);
  } else {
    console.log(`Storage bucket "${BUCKET}" already exists`);
  }
}

function contentTypeFor(file: string): string {
  const lower = file.toLowerCase();
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.gif')) return 'image/gif';
  return 'application/octet-stream';
}

async function uploadFile(
  client: AdminClient,
  localAbs: string,
  storagePath: string,
): Promise<string> {
  const buf = readFileSync(localAbs);
  const { error: upErr } = await client.storage.from(BUCKET).upload(storagePath, buf, {
    upsert: true,
    contentType: contentTypeFor(localAbs),
    cacheControl: '31536000',
  });
  if (upErr) throw upErr;
  const { data } = client.storage.from(BUCKET).getPublicUrl(storagePath);
  console.log(`Uploaded ${storagePath} -> ${data.publicUrl}`);
  return data.publicUrl;
}

async function uploadPlaceholders(client: AdminClient): Promise<{
  fighterPlaceholderUrl: string;
  eventPlaceholderUrl: string;
}> {
  const fighterLocal = join(ROOT, 'public', 'images', 'fighter-placeholder.svg');
  const eventLocal = join(ROOT, 'public', 'images', 'event-placeholder.svg');
  const fighterUrl = await uploadFile(client, fighterLocal, 'placeholders/fighter-placeholder.svg');
  const eventUrl = await uploadFile(client, eventLocal, 'placeholders/event-placeholder.svg');
  return { fighterPlaceholderUrl: fighterUrl, eventPlaceholderUrl: eventUrl };
}

function localFighterSvgFiles(): string[] {
  const dir = join(ROOT, 'public', 'images', 'fighters');
  return readdirSync(dir).filter(f => f.toLowerCase().endsWith('.svg'));
}

async function uploadFighterImages(
  client: AdminClient,
): Promise<Map<string, string>> {
  const idToUrl = new Map<string, string>();
  for (const file of localFighterSvgFiles()) {
    const storagePath = `${FIGHTERS_PREFIX}/${file}`;
    const publicUrl = await uploadFile(
      client,
      join(ROOT, 'public', 'images', 'fighters', file),
      storagePath,
    );
    const base = file.replace(/\.svg$/i, '');
    idToUrl.set(base, publicUrl);
  }
  return idToUrl;
}

/**
 * Any images under public/images/events/* (e.g. 1.png, 2.svg) for per-event art.
 */
async function uploadEventGallery(client: AdminClient): Promise<Map<string, string>> {
  const byFilename = new Map<string, string>();
  const dir = join(ROOT, 'public', 'images', 'events');
  if (!existsSync(dir)) {
    return byFilename;
  }
  const files = readdirSync(dir).filter(f => {
    const lower = f.toLowerCase();
    return (
      lower.endsWith('.svg') || lower.endsWith('.png') || lower.endsWith('.jpg')
      || lower.endsWith('.jpeg') || lower.endsWith('.webp') || lower.endsWith('.gif')
    );
  });
  for (const file of files) {
    const storagePath = `${EVENTS_PREFIX}/${file}`;
    const url = await uploadFile(client, join(dir, file), storagePath);
    byFilename.set(file, url);
  }
  return byFilename;
}

function fighterToRow(f: Fighter, idToPublicImage: Map<string, string>, fallbackImage: string) {
  const publicImage = idToPublicImage.get(f.id) ?? f.image;
  return {
    id: f.id,
    name: f.name,
    nickname: f.nickname ?? null,
    rating: f.rating,
    wins: f.wins,
    losses: f.losses,
    draws: f.draws,
    division: f.division,
    promotion: f.promotion,
    nationality: f.nationality,
    image: publicImage || fallbackImage,
    bio: f.bio ?? null,
    style: f.style,
    win_percentage: f.winPercentage,
    created_at: f.createdAt.toISOString(),
    sig_strikes_landed_per_15: f.sigStrikesLandedPer15 ?? null,
    sig_strike_accuracy: f.sigStrikeAccuracy ?? null,
    takedown_average: f.takedownAverage ?? null,
    takedown_defense: f.takedownDefense ?? null,
  };
}

function resolveEventImage(
  e: Event,
  eventPlaceholderUrl: string,
  eventFiles: Map<string, string>,
): string {
  const img = e.image.trim();
  if (img.startsWith('http://') || img.startsWith('https://')) {
    return img;
  }
  if (img.includes('event-placeholder')) {
    return eventPlaceholderUrl;
  }
  if (img.startsWith('/images/events/')) {
    const name = img.replace('/images/events/', '');
    return eventFiles.get(name) ?? eventPlaceholderUrl;
  }
  return eventPlaceholderUrl;
}

function eventToRow(
  e: Event,
  eventPlaceholderUrl: string,
  eventFiles: Map<string, string>,
) {
  return {
    id: e.id,
    name: e.name,
    date: e.date.toISOString(),
    location: e.location,
    description: e.description ?? null,
    image: resolveEventImage(e, eventPlaceholderUrl, eventFiles),
    status: e.status,
    match_ids: e.matches,
  };
}

function matchToRow(m: Match) {
  return {
    id: m.id,
    fighter1_id: m.fighter1_id,
    fighter2_id: m.fighter2_id,
    winner_id: m.winner_id ?? null,
    date: m.date.toISOString(),
    venue: m.venue,
    status: m.status,
    round: m.round ?? null,
    duration: m.duration ?? null,
  };
}

async function main() {
  const client = supabaseAdmin();
  await ensureBucket(client);

  const { eventPlaceholderUrl, fighterPlaceholderUrl } = await uploadPlaceholders(client);
  const eventGallery = await uploadEventGallery(client);
  const idToFighterUrl = await uploadFighterImages(client);
  if (idToFighterUrl.size === 0) {
    console.warn('No SVG files found in public/images/fighters');
  }

  const fighterRows = fighters.map(f => fighterToRow(f, idToFighterUrl, fighterPlaceholderUrl));
  const { error: fErr } = await client.from('fighters').upsert(fighterRows, { onConflict: 'id' });
  if (fErr) throw fErr;
  console.log(`Upserted ${fighterRows.length} rows into public.fighters`);

  const eventRows = events.map(e => eventToRow(e, eventPlaceholderUrl, eventGallery));
  const { error: eErr } = await client.from('events').upsert(eventRows, { onConflict: 'id' });
  if (eErr) throw eErr;
  console.log(`Upserted ${eventRows.length} rows into public.events`);

  const matchRows = matches.map(matchToRow);
  const { error: mErr } = await client.from('matches').upsert(matchRows, { onConflict: 'id' });
  if (mErr) throw mErr;
  console.log(`Upserted ${matchRows.length} rows into public.matches`);

  console.log('Done.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
