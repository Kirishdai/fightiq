import { supabase } from '@/app/lib/supabase';
import { mapEventRow } from '@/app/lib/mapEventAndMatchRow';
import type { Event } from '@/app/types';

export async function getEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    console.error('[getEvents]', error);
    return [];
  }

  return (data ?? []).map(row => mapEventRow(row as Record<string, unknown>));
}

export async function getEventById(id: string): Promise<Event | null> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('[getEventById]', error);
    return null;
  }

  if (!data) return null;
  return mapEventRow(data as Record<string, unknown>);
}
