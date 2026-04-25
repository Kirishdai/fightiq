import { NextResponse } from 'next/server';
import { fighters } from '@/data/fighters';

export async function GET() {
  return NextResponse.json(fighters);
}
