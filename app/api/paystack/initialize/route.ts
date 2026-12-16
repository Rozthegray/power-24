import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const key = process.env.PAYSTACK_SECRET_KEY;
    if (!key) return NextResponse.json({ error: 'PAYSTACK_SECRET_KEY missing in env' }, { status: 500 });
    const b = await req.json();
    const amt = Number(b?.amountNGN ?? b?.amount ?? 0);
    if (!amt || amt < 100) return NextResponse.json({ error: 'Invalid Naira amount' }, { status: 400 });
    const niche = String(b?.niche || 'solar');
    const phone = String(b?.customerPhone || '').replace(/\D/g, '');
    const rawEmail = String(b?.email || '').trim();
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : 'buyer' + (phone || Date.now()) + '@power24.ng';
    const origin = (process.env.NEXT_PUBLIC_APP_URL || req.headers.get('origin') || ('https://' + (req.headers.get('host') || 'power-24.vercel.app'))).replace(/\/$/, '');
    const ref = 'P24_' + niche.toUpperCase() + '_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const r = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, amount: Math.round(amt * 100), currency: 'NGN', reference: ref, callback_url: origin + '/checkout/success', metadata: { productId: b?.productId || 'custom', productName: b?.productName || 'Power-24 Order', niche, customerName: b?.customerName || 'Valued Buyer', customerPhone: phone, city: b?.city || 'Lagos', source: b?.source || 'web' } })
    });
    const d = await r.json();
    if (!r.ok || !d?.status) return NextResponse.json({ error: d?.message || 'Paystack failed' }, { status: 400 });
    return NextResponse.json({ status: 'success', authorization_url: d.data.authorization_url, access_code: d.data.access_code, reference: d.data.reference, amountNGN: amt });
  } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Paystack error' }, { status: 500 }); }
}
