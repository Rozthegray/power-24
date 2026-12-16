import { NextRequest, NextResponse } from 'next/server';
import { calculateSolarPlan } from '@/lib/solarEngine';
export async function POST(req: NextRequest) {
  try {
    const b = await req.json();
    const description = String(b?.description || '').trim();
    const city = String(b?.city || '').trim();
    if (!description && (!Array.isArray(b?.appliances) || !b.appliances.length)) {
      return NextResponse.json({ error: 'Describe your appliances or click Quick Add first.' }, { status: 400 });
    }
    const plan = calculateSolarPlan(description, city, Array.isArray(b?.appliances) ? b.appliances : undefined);
    return NextResponse.json({ status: 'ok', plan });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Calculation error' }, { status: 500 });
  }
}
