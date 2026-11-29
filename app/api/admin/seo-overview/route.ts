import { NextResponse } from 'next/server';
import { buildSeoPerformanceOverview } from '@/lib/seo-overview';

export const dynamic = 'force-dynamic';

export async function GET() {
  const payload = buildSeoPerformanceOverview();
  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
