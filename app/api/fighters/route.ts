import { NextResponse } from 'next/server';
import { supabase } from '@/app/lib/supabase';
import { mapFighterRow } from '@/app/lib/mapFighterRow';

export async function GET() {
  const { data, error } = await supabase
    .from('fighters')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching fighters from Supabase:', error);
    return NextResponse.json(
      { error: 'Failed to fetch fighters' },
      { status: 500 },
    );
  }

  const fighters = (data ?? []).map(row => mapFighterRow(row as Record<string, unknown>));
  return NextResponse.json(fighters);
}
