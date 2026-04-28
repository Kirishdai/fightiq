import { supabase } from '@/app/lib/supabase';
import { mapFighterRow } from '@/app/lib/mapFighterRow';
import type { Fighter } from '@/app/types';

export async function getFighters(): Promise<Fighter[]> {
  const { data, error } = await supabase
    .from('fighters')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('[getFighters]', error);
    return [];
  }

  return (data ?? []).map(row => mapFighterRow(row as Record<string, unknown>));
}

export async function getFighterById(id: string): Promise<Fighter | null> {
  const { data, error } = await supabase
    .from('fighters')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('[getFighterById]', error);
    return null;
  }

  if (!data) return null;
  return mapFighterRow(data as Record<string, unknown>);
}
