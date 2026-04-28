import { supabase } from '@/app/lib/supabase';
import { mapMatchRow } from '@/app/lib/mapEventAndMatchRow';
import type { Match } from '@/app/types';

export async function getMatches(): Promise<Match[]> {
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    console.error('[getMatches]', error);
    return [];
  }

  return (data ?? []).map(row => mapMatchRow(row as Record<string, unknown>));
}
