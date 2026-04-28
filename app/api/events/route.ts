import { NextResponse } from 'next/server';
import { getEvents } from '@/app/lib/getEvents';

export async function GET() {
  const events = await getEvents();
  return NextResponse.json(events);
}
