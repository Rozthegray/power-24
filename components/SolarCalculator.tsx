'use client';
import { useRef, useState } from 'react';
import { calculateSolarPlan, DetectedAppliance, SolarCalculationResult } from '@/lib/solarEngine';
import VoiceAgentModal from '@/components/VoiceAgentModal';
const QUICK_ITEMS = [
  { label: 'LED bulbs', add: '4 LED bulbs' }, { label: 'Standing fans', add: '2 standing fans' },
  { label: 'Fridge', add: '1 fridge' }, { label: 'Chest freezer', add: '1 medium chest freezer' },
  { label: 'TV + DSTV', add: '43-inch TV, DSTV decoder' }, { label: 'Water pump', add: '1 water pump' },
  { label: 'Split AC (1HP)', add: '1HP split AC' }, { label: 'Laptop', add: '1 laptop' },
  { label: 'Phone chargers', add: '3 phone chargers' }, { label: 'Security lights', add: '2 security lights' },
  { label: 'CCTV cameras', add: 'CCTV cameras' }, { label: 'Pressing iron', add: '1 pressing iron' }
];
const EXAMPLES = [
  'I want to power 4 LED bulbs, 2 standing fans, a 43-inch TV, DSTV decoder, and a small chest freezer for about 12 hours a day',
  'My house needs: fridge, 2 ACs in the bedrooms (1HP each), 6 lights, a water pump, and all my phone chargers running overnight',
  'Small salon \u2014 3 hair dryers, 4 LED lights, a TV, 2 fans, and a laptop. About 10 hours daily',
  'Power my 3-bedroom flat: fridge, deep freezer, 1.5HP split AC, 8 bulbs, 3 fans, TV, decoder, router, and 4 phone chargers'
];
function fmtNaira(n: number) { return '\u20A6' + Math.round(n).toLocaleString('en-NG'); }
function PinSvg() { return <svg className='w-4 h-4 shrink-0 text-rose-500' viewBox='0 0 24 24' fill='currentColor'><path d='M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z'/></svg>; }
function BoltSvg({ active }: { active: boolean }) { return <svg className={'w-4 h-4 shrink-0 ' + (active ? 'text-amber-300' : 'text-[#E0642B]')} viewBox='0 0 24 24' fill='currentColor'><path d='M13 2L4 14h6l-1 8 9-12h-6l1-8z'/></svg>; }
export default function SolarCalculator({ onTalkToAgent, showBrandBar = true }: { onTalkToAgent?: (ctx?: string) => void; showBrandBar?: boolean; [key: string]: unknown }) {
  const [text, setText] = useState('');
  const [city, setCity] = useState('');
  const [activeEx, setActiveEx] = useState<number>(0);
  const [plan, setPlan] = useState<SolarCalculationResult | null>(null);
  const [includeInstall, setIncludeInstall] = useState(true);
  const [busy, setBusy] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState<{ text: string; url?: string } | null>(null);
  const [callOpen, setCallOpen] = useState(false);
  const [callCtx, setCallCtx] = useState('');
  const resultRef = useRef<HTMLDivElement | null>(null);
  const triggerCall = function(ctx = '') { if (onTalkToAgent) { onTalkToAgent(ctx); } else { setCallCtx(ctx); setCallOpen(true); } };
  const addQuick = function(phrase: string) { setText(function(prev) { const t = prev.trim(); return (t ? (t.endsWith(',') ? t + ' ' + phrase : t + ', ' + phrase) : phrase).slice(0, 2000); }); };
  const runCalc = async function(overrideText?: string) {
    const query = (overrideText !== undefined ? overrideText : text).trim();
    if (!query) return;
    setBusy(true); setQuoteStatus(null);
    try {
      const r = await fetch('/api/solar-calculate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description: query, city }) });
      const d = await r.json();
      setPlan(d?.plan || calculateSolarPlan(query, city));
    } catch { setPlan(calculateSolarPlan(query, city)); }
    setBusy(false);
    setTimeout(function() { resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  };
  const updateAppliance = function(idx: number, field: 'qty' | 'hoursPerDay', val: number) {
    if (!plan) return;
    const updated: DetectedAppliance[] = plan.appliances.map(function(a, i) {
      if (i !== idx) return a;
      const nv = field === 'qty' ? Math.max(1, Math.min(50, val)) : Math.max(0.5, Math.min(24, val));
      const q = field === 'qty' ? nv : a.qty;
      const h = field === 'hoursPerDay' ? nv : a.hoursPerDay;
      return { ...a, qty: q, hoursPerDay: h, dailyWh: Math.round(q * a.watts * a.dutyCycle * h) };
    });
    setPlan(calculateSolarPlan(text, city, updated));
  };
  const sendQuote = async function() {
    if (!plan) return;
    const total = includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN;
    const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productName: plan.recommendedKitName + (includeInstall ? ' (Turnkey Installed)' : ' (Equipment Only)'), amountNGN: total, niche: 'solar', city: plan.city }) });
    const d = await r.json();
    if (d?.quoteId) setQuoteStatus({ text: 'Quote ' + d.quoteId + ' generated for ' + fmtNaira(total), url: d.whatsappUrl });
  };
  const startPaystack = async function() {
    if (!plan) return;
    const total = includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN;
    const r = await fetch('/api/paystack/initialize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId: plan.recommendedKitId, productName: plan.recommendedKitName, amountNGN: total, niche: 'solar', city: plan.city, source: 'solar_calculator' }) });
    const d = await r.json();
    if (d?.authorization_url) window.location.href = d.authorization_url;
  };
  return (
    <>
    <section id='solar-calculator' className='bg-gradient-to-b from-[#F4FAF7] via-[#F8FCFA] to-white border-b border-emerald-950/10'>
      {showBrandBar && (
        <div className='w-full bg-white/95 border-b border-emerald-950/10'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>
            <div className='flex items-center gap-2.5'><span className='w-8 h-8 rounded-full bg-[#065F46] flex items-center justify-center'><span className='w-3.5 h-3.5 rounded-full bg-[#D9531E]' /></span><span className='text-lg font-extrabold tracking-tight text-[#111827]'>Power<span className='text-[#047857]'>24</span></span></div>
            <div className='flex items-center gap-4'><span className='hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-wider text-[#047857]'><span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />SYSTEM LIVE</span><button type='button' onClick={function() { triggerCall(plan ? 'Solar Plan: ' + plan.recommendedKitName : 'General Solar Calculator Inquiry'); }} className='px-4 py-2 rounded-lg bg-white hover:bg-emerald-50 border border-[#047857]/60 text-[#065F46] text-xs font-bold transition'>Call an Expert</button></div>
          </div>
        </div>
      )}
      <div className='max-w-[760px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12'>
        <div className='space-y-4'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /><span className='text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#6B8578]'>DESCRIBE YOUR APPLIANCES</span><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /></div>
          <div className='bg-white rounded-2xl shadow-[0_14px_38px_rgba(4,120,87,0.07)] border border-emerald-950/10 overflow-hidden'>
            <div className='h-[5px] w-full bg-gradient-to-r from-[#065F46] via-[#059669] to-[#D9531E]' />
            <div className='p-6 pb-3'>
              <textarea rows={4} maxLength={2000} value={text} onChange={function(e) { setText(e.target.value); }} placeholder='E.g. "I want to power 2 standing fans, 4 LED bulbs, a medium chest freezer, 43-inch TV, DSTV decoder, and charge 3 phones every night..."' className='w-full resize-none border-0 focus:outline-none text-sm sm:text-[15px] text-[#111827] placeholder:text-gray-400 leading-relaxed bg-transparent' />
              <div className='flex justify-end pt-1'><span className='px-2 py-0.5 rounded-md bg-[#EFF7F3] border border-emerald-900/10 text-[#3B6E57] font-mono text-[10.5px]'>{text.length}/2000</span></div>
            </div>
            <div className='bg-[#F1FAF5] border-t border-emerald-950/10 p-5 sm:p-6 space-y-4'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='text-[10px] font-mono uppercase tracking-[0.16em] text-[#6B8578] mr-1'>QUICK ADD &rarr;</span>
                {QUICK_ITEMS.map(function(q) { return <button key={q.label} type='button' onClick={function() { addQuick(q.add); }} className='px-3 py-1.5 rounded-full bg-white hover:bg-emerald-50 hover:border-emerald-600/40 border border-emerald-950/15 text-[11.5px] font-medium text-[#1F2937] transition'>+ {q.label}</button>; })}
              </div>
              <div className='flex flex-col sm:flex-row gap-3 pt-1'>
                <div className='sm:w-[215px] flex items-center gap-2 bg-white border border-emerald-950/15 rounded-xl px-3.5 h-11'><PinSvg /><input type='text' value={city} onChange={function(e) { setCity(e.target.value); }} placeholder='Your city (optional)' className='w-full text-xs sm:text-sm bg-transparent focus:outline-none text-[#111827] placeholder:text-gray-400' /></div>
                <button type='button' disabled={!text.trim() || busy} onClick={function() { runCalc(); }} className={'flex-1 h-11 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 ' + (text.trim() ? 'bg-[#047857] hover:bg-[#065F46] text-white shadow-sm' : 'bg-[#E5F2EB] text-[#065F46] cursor-not-allowed')}><BoltSvg active={Boolean(text.trim())} /><span>{busy ? 'Calculating Load & Sizing...' : 'Generate My Solar Plan'}</span></button>
              </div>
            </div>
          </div>
        </div>
        {plan && (
          <div ref={resultRef} className='bg-white rounded-2xl border border-emerald-900/15 shadow-lg p-6 sm:p-7 space-y-6'>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-4'>
              <div><span className='px-2.5 py-1 rounded-md bg-[#E6F4EE] text-[#047857] text-[10.5px] font-mono font-bold uppercase'>Engineering Plan &bull; {plan.city}</span><h3 className='text-xl sm:text-2xl font-extrabold text-[#111827] mt-2'>{plan.recommendedKitName}</h3></div>
              <div className='text-left sm:text-right'><div className='text-[11px] text-gray-500'>{includeInstall ? 'Turnkey Installed Cost' : 'Equipment Only Cost'}</div><div className='text-2xl sm:text-3xl font-extrabold text-[#047857]'>{fmtNaira(includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN)}</div></div>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs'>
              <div className='rounded-xl bg-[#F4FAF7] p-3.5 border border-emerald-900/10'><div className='text-gray-500'>Running / Surge</div><div className='text-sm font-extrabold text-[#111827] mt-1'>{plan.totalRunningWatts}W / {plan.peakSurgeWatts}W</div></div>
              <div className='rounded-xl bg-[#F4FAF7] p-3.5 border border-emerald-900/10'><div className='text-gray-500'>Daily Demand</div><div className='text-sm font-extrabold text-[#111827] mt-1'>{plan.dailyEnergyKwh} kWh/day</div></div>
              <div className='rounded-xl bg-[#F4FAF7] p-3.5 border border-emerald-900/10'><div className='text-gray-500'>Backup Autonomy</div><div className='text-sm font-extrabold text-[#047857] mt-1'>~{plan.backupHoursAvg} Hours</div></div>
              <div className='rounded-xl bg-[#F4FAF7] p-3.5 border border-emerald-900/10'><div className='text-gray-500'>Fuel Saved / Mo</div><div className='text-sm font-extrabold text-[#C2410C] mt-1'>{fmtNaira(plan.monthlyFuelSavingsNGN)}</div></div>
            </div>
            <div className='space-y-2.5'><div className='text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500'>Detected Appliances (Editable)</div><div className='overflow-x-auto rounded-xl border border-black/10'><table className='w-full text-left text-xs'>
              <thead className='bg-gray-50 text-gray-600'><tr><th className='p-2.5'>Appliance</th><th className='p-2.5'>Watts</th><th className='p-2.5'>Qty</th><th className='p-2.5'>Hrs/Day</th><th className='p-2.5 text-right'>Daily Wh</th></tr></thead>
              <tbody className='divide-y divide-black/5'>{plan.appliances.map(function(a, i) { return <tr key={a.id}><td className='p-2.5 font-medium'>{a.name}</td><td className='p-2.5 text-gray-500'>{a.watts}W</td><td className='p-2.5'><input type='number' min={1} max={50} value={a.qty} onChange={function(e) { updateAppliance(i, 'qty', Number(e.target.value)); }} className='w-12 rounded-md border px-1.5 py-0.5 text-center' /></td><td className='p-2.5'><input type='number' min={0.5} max={24} step={0.5} value={a.hoursPerDay} onChange={function(e) { updateAppliance(i, 'hoursPerDay', Number(e.target.value)); }} className='w-14 rounded-md border px-1.5 py-0.5 text-center' /></td><td className='p-2.5 text-right font-semibold'>{a.dailyWh.toLocaleString()} Wh</td></tr>; })}</tbody>
            </table></div></div>
            <div className='space-y-2.5'><div className='flex flex-wrap items-center justify-between gap-2'><span className='text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500'>NGN Bill of Quantities</span><label className='inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer'><input type='checkbox' checked={includeInstall} onChange={function(e) { setIncludeInstall(e.target.checked); }} />Include Installation &amp; Protection</label></div>
            <div className='divide-y divide-black/10 rounded-xl border border-black/10 overflow-hidden'>{plan.boq.filter(function(_, idx) { return includeInstall || idx < 3; }).map(function(line) { return <div key={line.item} className='p-3 bg-white flex justify-between gap-3 text-xs'><div><div className='font-bold text-[#111827]'>{line.qty}x {line.item}</div><div className='text-[11px] text-gray-500'>{line.spec}</div></div><div className='font-extrabold shrink-0'>{fmtNaira(line.totalNGN)}</div></div>; })}</div></div>
            <ul className='bg-[#F1FAF5] rounded-xl p-3.5 space-y-1 text-xs text-emerald-950'>{plan.engineeringNotes.map(function(n) { return <li key={n}>&#10003; {n}</li>; })}</ul>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-2.5'><button type='button' onClick={function() { startPaystack(); }} className='py-3 px-4 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold'>Pay via Paystack</button><button type='button' onClick={function() { sendQuote(); }} className='py-3 px-4 rounded-xl bg-white border border-black/15 text-[#111827] text-xs font-bold'>Official NGN Quote</button><button type='button' onClick={function() { triggerCall('Solar Calculator Result: ' + plan.recommendedKitName + ' (' + fmtNaira(includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN) + ') in ' + plan.city); }} className='py-3 px-4 rounded-xl bg-[#111827] text-white text-xs font-bold'>Call Tunde (Solar)</button></div>
            {quoteStatus && <div className='p-3 rounded-xl bg-emerald-50 text-emerald-900 text-xs flex justify-between items-center'><span>{quoteStatus.text}</span>{quoteStatus.url && <a href={quoteStatus.url} target='_blank' rel='noreferrer' className='font-bold underline'>Open WhatsApp &rarr;</a>}</div>}
          </div>
        )}
        <div className='space-y-4'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /><span className='text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#6B8578]'>TRY THESE EXAMPLES</span><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /></div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-3.5'>{EXAMPLES.map(function(ex, i) { const on = activeEx === i; return <button key={ex} type='button' onClick={function() { setActiveEx(i); setText(ex); runCalc(ex); }} className={'text-left rounded-xl p-4 sm:p-5 border transition flex gap-2.5 items-start shadow-[0_4px_16px_rgba(4,120,87,0.04)] ' + (on ? 'bg-[#F8FCFA] border-[#047857] ring-1 ring-[#047857]/15' : 'bg-white hover:border-[#047857]/50 border-emerald-950/10')}><span className='text-[#C2410C] font-bold text-base leading-none mt-0.5'>&rsaquo;</span><span className='text-xs sm:text-[13px] text-[#1F2937] leading-relaxed'>{ex}</span></button>; })}</div>
        </div>
        <div className='space-y-4'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /><span className='text-[10.5px] font-mono tracking-[0.22em] uppercase text-[#6B8578]'>HOW IT WORKS</span><span className='h-px flex-1 max-w-[140px] bg-emerald-950/10' /></div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-3.5'>
            <div className='bg-white rounded-2xl p-5 border border-emerald-950/10 space-y-2.5'><span className='inline-block px-2 py-0.5 rounded-md bg-[#E6F4EE] text-[#047857] font-mono text-[11px] font-bold'>01</span><h4 className='text-base font-bold text-[#111827]'>Describe</h4><p className='text-xs text-gray-600 leading-relaxed'>List your appliances in plain English. No engineering degree required.</p></div>
            <div className='bg-white rounded-2xl p-5 border border-emerald-950/10 space-y-2.5'><span className='inline-block px-2 py-0.5 rounded-md bg-[#FCECE8] text-[#C2410C] font-mono text-[11px] font-bold'>02</span><h4 className='text-base font-bold text-[#111827]'>Calculate</h4><p className='text-xs text-gray-600 leading-relaxed'>Our AI sizes your inverter, batteries and panels using Nigerian-specific wattage data.</p></div>
            <div className='bg-white rounded-2xl p-5 border border-emerald-950/10 space-y-2.5'><span className='inline-block px-2 py-0.5 rounded-md bg-[#E6F4EE] text-[#047857] font-mono text-[11px] font-bold'>03</span><h4 className='text-base font-bold text-[#111827]'>Connect</h4><p className='text-xs text-gray-600 leading-relaxed'>Get a full NGN breakdown and speak to a NAESCO-certified local installer.</p></div>
          </div>
        </div>
      </div>
    </section>
    {!onTalkToAgent && <VoiceAgentModal isOpen={callOpen} onClose={function() { setCallOpen(false); }} niche='solar' brandName='SunGrid NG' productContext={callCtx} />}
    </>
  );
}
