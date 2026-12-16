import { NextRequest, NextResponse } from 'next/server';
export async function GET(req: NextRequest) {
  try {
    const key = process.env.PAYSTACK_SECRET_KEY;
    const ref = req.nextUrl.searchParams.get('reference');
    if (!key || !ref) return NextResponse.json({ verified: false, error: 'Missing reference' }, { status: 400 });
    const r = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(ref), { headers: { Authorization: 'Bearer ' + key }, cache: 'no-store' });
    const p = await r.json();
    if (!r.ok || !p?.status) return NextResponse.json({ verified: false, error: p?.message || 'Failed' }, { status: 400 });
    const tx = p.data;
    return NextResponse.json({ verified: tx.status === 'success', status: tx.status, reference: tx.reference, amountNGN: Math.round((tx.amount || 0) / 100), metadata: tx.metadata || {} });
  } catch (e: unknown) { return NextResponse.json({ verified: false, error: e instanceof Error ? e.message : 'Error' }, { status: 500 }); }
}
