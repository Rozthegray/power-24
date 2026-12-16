'use client';
import { useState } from 'react';
import { formatNaira } from '@/lib/catalog';
interface Props { niche: 'solar' | 'generators' | 'realestate'; productId: string; productName: string; basePrice: number; inspectionOrDepositPrice?: number; description: string; benefits: string[]; location: string; condition: string; specLabel?: string; onTalkToAgent?: () => void; }
export default function ProductDetailsSuite({ niche, productId, productName, basePrice, inspectionOrDepositPrice, description, benefits, location, condition, specLabel, onTalkToAgent }: Props) {
  const isSolar = niche === 'solar', isRE = niche === 'realestate';
  const opts = isRE ? [{ id: 'inspect', title: 'Site / Video Inspection', note: 'Verified agent tour & title review', extra: 0 }, { id: 'legal', title: 'Inspection + Title Search', note: 'Includes official registry title verification', extra: 150000 }] : isSolar ? [{ id: 'hw', title: 'Equipment Only', note: 'Factory-sealed box with standard accessories', extra: 0 }, { id: 'inst', title: 'Equipment + Full Installation', note: 'Cables, breakers, mounting & setup', extra: 180000 }] : [{ id: 'unit', title: 'Tested Generator Only', note: 'Load-tested at yard, ready for dispatch', extra: 0 }, { id: 'ats', title: 'Unit + Auto Changeover (ATS)', note: 'Automatic transfer panel & cables', extra: 350000 }];
  const [sel, setSel] = useState(opts[0].id);
  const [mode, setMode] = useState<'full' | 'deposit'>(isRE || basePrice > 15000000 ? 'deposit' : 'full');
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [phone, setPhone] = useState(''), [city, setCity] = useState(location);
  const [busy, setBusy] = useState<'pay' | 'quote' | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string; url?: string } | null>(null);
  const [reviews, setReviews] = useState([{ author: 'Chukwuemeka O.', city: 'Lekki, Lagos', comment: 'Delivered on time and works exactly as promised.' }, { author: 'Amina B.', city: 'Wuse II, Abuja', comment: 'Verified everything before payment. Great service.' }, { author: 'Tunde A.', city: 'Ikeja, Lagos', comment: 'Transparent Naira pricing and fast team support.' }]);
  const [rName, setRName] = useState(''), [rText, setRText] = useState('');
  const opt = opts.find(function(o) { return o.id === sel; }) || opts[0];
  const fullTotal = basePrice + opt.extra;
  const depTotal = inspectionOrDepositPrice || Math.min(Math.round(fullTotal * 0.2), 2500000);
  const dueNow = mode === 'deposit' ? depTotal : fullTotal;
  const pay = async function() {
    setMsg(null); setBusy('pay');
    try {
      const r = await fetch('/api/paystack/initialize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, productName: productName + ' (' + opt.title + ')', amountNGN: dueNow, niche, customerName: name || 'Website Customer', email, customerPhone: phone, city, source: 'web' }) });
      const d = await r.json();
      if (!r.ok || !d.authorization_url) throw new Error(d.error || 'Paystack failed');
      window.location.href = d.authorization_url;
    } catch (e: unknown) { setMsg({ ok: false, text: e instanceof Error ? e.message : 'Paystack failed' }); setBusy(null); }
  };
  const quote = async function() {
    setMsg(null); setBusy('quote');
    try {
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productName: productName + ' (' + opt.title + ')', amountNGN: fullTotal, niche, customerName: name || 'Prospective Buyer', customerEmail: email, customerPhone: phone, city }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Quote failed');
      setMsg({ ok: true, text: 'Official Quote ' + d.quoteId + ' created for ' + d.formattedPrice, url: d.whatsappUrl });
    } catch (e: unknown) { setMsg({ ok: false, text: e instanceof Error ? e.message : 'Quote error' }); } finally { setBusy(null); }
  };
  return (
    <div className='mt-10 space-y-12 border-t border-black/10 pt-10'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
        <div className='lg:col-span-7 space-y-6'>
          <h2 className='text-2xl font-bold text-[#111827]'>Full Description &amp; Buyer Guide</h2>
          <div className='space-y-4 text-sm sm:text-base text-[#374151] leading-relaxed'><p>{description}</p><p>{isRE ? 'Schedule a physical site inspection or live video walkthrough, review the Certificate of Occupancy / title documents, and lock in your reservation online via Paystack.' : isSolar ? 'When NEPA goes off, your lights, TVs, fans, freezer, and inverter ACs stay on smoothly with zero fuel stress. Pay via Paystack, send a quote, or call our Solar Sales Agent.' : 'Every generator is load-tested before leaving our yard so you get steady voltage and dependable backup power. Order via Paystack, send a quote, or call our Generator Specialist.'}</p></div>
          <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs'><div className='rounded-2xl bg-[#F9FAFB] p-4 border'><div className='text-gray-500'>Condition / Title</div><div className='font-bold mt-1'>{condition}</div></div><div className='rounded-2xl bg-[#F9FAFB] p-4 border'><div className='text-gray-500'>Location</div><div className='font-bold mt-1'>{location}</div></div>{specLabel && <div className='rounded-2xl bg-[#F9FAFB] p-4 border'><div className='text-gray-500'>Capacity / Type</div><div className='font-bold mt-1'>{specLabel}</div></div>}</div>
          <ul className='grid grid-cols-1 sm:grid-cols-2 gap-3'>{benefits.map(function(b) { return <li key={b} className='bg-white border border-black/10 rounded-2xl px-4 py-3 text-sm flex gap-2'><span className='text-emerald-600 font-bold'>✓</span><span>{b}</span></li>; })}</ul>
        </div>
        <div className='lg:col-span-5 bg-[#F9FAFB] border border-black/10 rounded-3xl p-6 space-y-4'>
          <h3 className='text-xl font-bold text-[#111827]'>Options &amp; Instant Checkout</h3>
          <div className='space-y-2'>{opts.map(function(o) { return <button key={o.id} type='button' onClick={function() { setSel(o.id); }} className={'w-full text-left rounded-2xl p-3.5 border flex justify-between gap-3 ' + (sel === o.id ? 'bg-white border-black ring-1 ring-black' : 'bg-white/70 border-black/10')}><div><div className='text-sm font-semibold'>{o.title}</div><div className='text-xs text-gray-500'>{o.note}</div></div><div className='text-xs font-bold shrink-0'>{o.extra === 0 ? 'Included' : '+' + formatNaira(o.extra)}</div></button>; })}</div>
          <div className='grid grid-cols-2 gap-2 text-xs'><button type='button' onClick={function() { setMode('full'); }} className={'p-3 rounded-2xl border text-left ' + (mode === 'full' ? 'bg-white border-black font-bold' : 'bg-white/60 border-black/10')}><div>Full Payment</div><div className='text-sm mt-0.5'>{formatNaira(fullTotal)}</div></button><button type='button' onClick={function() { setMode('deposit'); }} className={'p-3 rounded-2xl border text-left ' + (mode === 'deposit' ? 'bg-white border-black font-bold' : 'bg-white/60 border-black/10')}><div>{isRE ? 'Inspection Fee' : '20% Deposit'}</div><div className='text-sm mt-0.5'>{formatNaira(depTotal)}</div></button></div>
          <div className='space-y-2'><input type='text' placeholder='Your Full Name' value={name} onChange={function(e) { setName(e.target.value); }} className='w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-sm' /><input type='email' placeholder='Email (optional)' value={email} onChange={function(e) { setEmail(e.target.value); }} className='w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-sm' /><input type='tel' placeholder='Phone / WhatsApp Number' value={phone} onChange={function(e) { setPhone(e.target.value); }} className='w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-sm' /><input type='text' placeholder='Delivery City' value={city} onChange={function(e) { setCity(e.target.value); }} className='w-full rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-sm' /></div>
          <div className='pt-2 border-t flex justify-between items-center'><span className='text-xs text-gray-500'>Amount Due Now</span><span className='text-2xl font-extrabold'>{formatNaira(dueNow)}</span></div>
          <button type='button' disabled={busy !== null} onClick={pay} className='w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold'>{busy === 'pay' ? 'Opening Paystack...' : 'Pay ' + formatNaira(dueNow) + ' with Paystack'}</button>
          <div className='grid grid-cols-2 gap-2'><button type='button' disabled={busy !== null} onClick={quote} className='py-3 rounded-full bg-white border border-black/15 text-xs font-bold'>{busy === 'quote' ? 'Sending...' : 'Send Official Quote'}</button>{onTalkToAgent && <button type='button' onClick={onTalkToAgent} className='py-3 rounded-full bg-[#111827] text-white text-xs font-bold'>Call Sales Agent</button>}</div>
          {msg && <div className={'p-3 rounded-2xl text-xs ' + (msg.ok ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-800')}><p>{msg.text}</p>{msg.url && <a href={msg.url} target='_blank' rel='noreferrer' className='font-bold underline block mt-1'>Open Quote on WhatsApp →</a>}</div>}
        </div>
      </div>
      <div className='space-y-4 border-t border-black/10 pt-8'><h2 className='text-xl font-bold'>Customer Reviews (4.9 ★)</h2><div className='grid grid-cols-1 md:grid-cols-3 gap-4'>{reviews.map(function(r, i) { return <div key={i} className='bg-white border border-black/10 rounded-3xl p-5 space-y-3'><div className='text-amber-500 text-xs'>★★★★★</div><p className='text-sm text-gray-700'>&ldquo;{r.comment}&rdquo;</p><div className='text-xs font-bold'>{r.author} <span className='font-normal text-gray-500'>• {r.city}</span></div></div>; })}</div><form onSubmit={function(e) { e.preventDefault(); if (!rName || !rText) return; setReviews([{ author: rName, city: 'Nigeria', comment: rText }, ...reviews]); setRName(''); setRText(''); }} className='flex flex-col sm:flex-row gap-2 pt-2'><input type='text' placeholder='Your Name' value={rName} onChange={function(e) { setRName(e.target.value); }} className='rounded-xl border px-3.5 py-2 text-sm' /><input type='text' placeholder='Write a quick review...' value={rText} onChange={function(e) { setRText(e.target.value); }} className='flex-1 rounded-xl border px-3.5 py-2 text-sm' /><button type='submit' className='px-5 py-2 rounded-full bg-black text-white text-xs font-semibold'>Post Review</button></form></div>
    </div>
  );
}
