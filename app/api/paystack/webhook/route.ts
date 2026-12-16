import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) { try { await req.json(); } catch {} return NextResponse.json({ received: true }); }
