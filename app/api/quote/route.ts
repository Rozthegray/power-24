import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const b = await req.json();
    const productName = String(b?.productName || 'Equipment Package');
    const amountNGN = Number(b?.amountNGN || 0);
    const customerName = String(b?.customerName || 'Valued Client');
    const city = String(b?.city || 'Lagos, Nigeria');
    const niche = String(b?.niche || 'solar');
    const quoteId = 'QTE-' + niche.toUpperCase() + '-' + Date.now().toString().slice(-6);
    const formattedPrice = '\u20A6' + amountNGN.toLocaleString('en-NG');
    const summaryText = ['POWER-24 QUOTE (' + quoteId + ')', 'Client: ' + customerName, 'Item: ' + productName, 'Amount: ' + formattedPrice, 'Location: ' + city].join('\n');
    const whatsappUrl = 'https://wa.me/2348000000000?text=' + encodeURIComponent(summaryText);
    return NextResponse.json({ status: 'sent', quoteId, productName, amountNGN, formattedPrice, customerName, city, summaryText, whatsappUrl });
  } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Quote error' }, { status: 500 }); }
}
