'use client';
import { useRef, useState } from 'react';
import { calculateSolarPlan, DetectedAppliance, SolarCalculationResult } from '@/lib/solarEngine';
const QUICK_ITEMS = [
  { label: 'LED bulbs', add: '4 LED bulbs' },
  { label: 'Standing fans', add: '2 standing fans' },
  { label: 'Fridge', add: '1 fridge' },
  { label: 'Chest freezer', add: '1 medium chest freezer' },
  { label: 'TV + DSTV', add: '43-inch TV, DSTV decoder' },
  { label: 'Water pump', add: '1 water pump' },
  { label: 'Split AC (1HP)', add: '1HP split AC' },
  { label: 'Laptop', add: '1 laptop' },
  { label: 'Phone chargers', add: '3 phone chargers' },
  { label: 'Security lights', add: '2 security lights' },
  { label: 'CCTV cameras', add: 'CCTV cameras' },
  { label: 'Pressing iron', add: '1 pressing iron' }
];
const EXAMPLES = [
  'I want to power 4 LED bulbs, 2 standing fans, a 43-inch TV, DSTV decoder, and a small chest freezer for about 12 hours a day',
  'My house needs: fridge, 2 ACs in the bedrooms (1HP each), 6 lights, a water pump, and all my phone chargers running overnight',
  'Small salon - 3 hair dryers, 4 LED lights, a TV, 2 fans, and a laptop. About 10 hours daily',
  'Power my 3-bedroom flat: fridge, deep freezer, 1.5HP split AC, 8 bulbs, 3 fans, TV, decoder, router, and 4 phone chargers'
];
function fmtNaira(n: number) { return '\u20A6' + Math.round(n).toLocaleString('en-NG'); }
export default function SolarCalculator({ onTalkToAgent }: { onTalkToAgent?: (ctx?: string) => void; [key: string]: unknown }) {
  const [text, setText] = useState('');
  const [city, setCity] = useState('');
  const [plan, setPlan] = useState<SolarCalculationResult | null>(null);
  const [includeInstall, setIncludeInstall] = useState(true);
  const [busy, setBusy] = useState(false);
  const [quoteStatus, setQuoteStatus] = useState<{ text: string; url?: string } | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const addQuick = function(phrase: string) {
    setText(function(prev) {
      const t = prev.trim();
      const next = t ? (t.endsWith(',') ? t + ' ' + phrase : t + ', ' + phrase) : phrase;
      return next.slice(0, 2000);
    });
  };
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
      const nextVal = field === 'qty' ? Math.max(1, Math.min(50, val)) : Math.max(0.5, Math.min(24, val));
      const next = { ...a, [field]: nextVal };
      next.dailyWh = Math.round(next.qty * next.watts * next.dutyCycle * next.hoursPerDay);
      return next;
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
    <section id='solar-calculator' className='py-14 sm:py-20 bg-[#F4F9F6] border-b border-emerald-900/10'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 space-y-12'>
        <div className='space-y-5'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /><span className='text-[11px] font-mono tracking-[0.22em] uppercase text-[#4B6358]'>DESCRIBE YOUR APPLIANCES</span><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /></div>
          <div className='bg-white rounded-3xl shadow-[0_14px_40px_rgba(6,78,59,0.08)] border border-emerald-900/10 overflow-hidden'>
            <div className='h-1.5 w-full bg-gradient-to-r from-[#047857] via-[#059669] to-[#D97706]' />
            <div className='relative p-5 sm:p-7 pb-4'>
              <textarea rows={4} maxLength={2000} value={text} onChange={function(e) { setText(e.target.value); }} placeholder='E.g. "I want to power 2 standing fans, 4 LED bulbs, a medium chest freezer, 43-inch TV, DSTV decoder, and charge 3 phones every night..."' className='w-full resize-none border-0 focus:outline-none text-sm sm:text-base text-[#111827] placeholder:text-gray-400 leading-relaxed bg-transparent' />
              <div className='flex justify-end'><span className='px-2.5 py-1 rounded-lg bg-[#EFF7F3] text-[#2F6F55] font-mono text-[11px]'>{text.length}/2000</span></div>
            </div>
            <div className='bg-[#F3FAF6] border-t border-emerald-900/10 p-5 sm:p-7 space-y-5'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='text-[11px] font-mono uppercase tracking-wider text-[#5A7568] mr-1'>QUICK ADD →</span>
                {QUICK_ITEMS.map(function(q) { return <button key={q.label} type='button' onClick={function() { addQuick(q.add); }} className='px-3.5 py-1.5 rounded-full bg-white hover:bg-emerald-50 border border-emerald-900/15 text-xs font-medium text-[#1F2937] transition'>+ {q.label}</button>; })}
              </div>
              <div className='flex flex-col sm:flex-row gap-3'>
                <div className='sm:w-56 flex items-center gap-2 bg-white border border-emerald-900/15 rounded-2xl px-4 h-12'>
                  <span className='text-rose-500 text-sm'>📍</span>
                  <input type='text' value={city} onChange={function(e) { setCity(e.target.value); }} placeholder='Your city (optional)' className='w-full text-sm bg-transparent focus:outline-none text-[#111827] placeholder:text-gray-400' />
                </div>
                <button type='button' disabled={!text.trim() || busy} onClick={function() { runCalc(); }} className={'flex-1 h-12 rounded-2xl font-bold text-sm sm:text-base transition flex items-center justify-center gap-2 ' + (text.trim() ? 'bg-[#047857] hover:bg-[#065F46] text-white shadow-sm' : 'bg-[#E6F2EC] text-[#047857] cursor-not-allowed')}>
                  <span>⚡</span><span>{busy ? 'Calculating Load & Sizing...' : 'Generate My Solar Plan'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        {plan && (
          <div ref={resultRef} className='bg-white rounded-3xl border border-emerald-900/15 shadow-lg p-6 sm:p-8 space-y-7'>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-5'>
              <div><span className='px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase'>Engineering Recommendation • {plan.city}</span><h3 className='text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2'>{plan.recommendedKitName}</h3></div>
              <div className='text-left sm:text-right'><div className='text-xs text-gray-500'>{includeInstall ? 'Turnkey Installed Cost' : 'Equipment Only Cost'}</div><div className='text-3xl font-extrabold text-[#047857]'>{fmtNaira(includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN)}</div></div>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs'>
              <div className='rounded-2xl bg-[#F4F9F6] p-4 border border-emerald-900/10'><div className='text-gray-500'>Running / Surge Load</div><div className='text-base font-extrabold text-[#111827] mt-1'>{plan.totalRunningWatts}W / {plan.peakSurgeWatts}W</div></div>
              <div className='rounded-2xl bg-[#F4F9F6] p-4 border border-emerald-900/10'><div className='text-gray-500'>Daily Energy Demand</div><div className='text-base font-extrabold text-[#111827] mt-1'>{plan.dailyEnergyKwh} kWh/day</div></div>
              <div className='rounded-2xl bg-[#F4F9F6] p-4 border border-emerald-900/10'><div className='text-gray-500'>Est. Backup Autonomy</div><div className='text-base font-extrabold text-[#047857] mt-1'>~{plan.backupHoursAvg} Hours</div></div>
              <div className='rounded-2xl bg-[#F4F9F6] p-4 border border-emerald-900/10'><div className='text-gray-500'>Est. Fuel Saved / Mo</div><div className='text-base font-extrabold text-amber-700 mt-1'>{fmtNaira(plan.monthlyFuelSavingsNGN)}</div></div>
            </div>
            <div className='space-y-3'>
              <div className='text-xs font-bold uppercase tracking-wider text-gray-500'>Detected Appliance Load Breakdown (Editable)</div>
              <div className='overflow-x-auto rounded-2xl border border-black/10'>
                <table className='w-full text-left text-xs sm:text-sm'>
                  <thead className='bg-gray-50 text-gray-600'><tr><th className='p-3'>Appliance</th><th className='p-3'>Watts</th><th className='p-3'>Qty</th><th className='p-3'>Hrs/Day</th><th className='p-3 text-right'>Daily Wh</th></tr></thead>
                  <tbody className='divide-y divide-black/5'>{plan.appliances.map(function(a, i) { return <tr key={a.id}><td className='p-3 font-medium'>{a.name}</td><td className='p-3 text-gray-500'>{a.watts}W</td><td className='p-3'><input type='number' min={1} max={50} value={a.qty} onChange={function(e) { updateAppliance(i, 'qty', Number(e.target.value)); }} className='w-14 rounded-lg border px-2 py-1 text-center' /></td><td className='p-3'><input type='number' min={0.5} max={24} step={0.5} value={a.hoursPerDay} onChange={function(e) { updateAppliance(i, 'hoursPerDay', Number(e.target.value)); }} className='w-16 rounded-lg border px-2 py-1 text-center' /></td><td className='p-3 text-right font-semibold'>{a.dailyWh.toLocaleString()} Wh</td></tr>; })}</tbody>
                </table>
              </div>
            </div>
            <div className='space-y-3'>
              <div className='flex items-center justify-between'><span className='text-xs font-bold uppercase tracking-wider text-gray-500'>Realistic 2026 NGN Bill of Quantities</span><label className='inline-flex items-center gap-2 text-xs font-semibold cursor-pointer'><input type='checkbox' checked={includeInstall} onChange={function(e) { setIncludeInstall(e.target.checked); }} />Include Installation &amp; Protection Kit</label></div>
              <div className='divide-y divide-black/10 rounded-2xl border border-black/10 overflow-hidden'>{plan.boq.filter(function(_, idx) { return includeInstall || idx < 3; }).map(function(line) { return <div key={line.item} className='p-3.5 bg-white flex justify-between gap-4 text-xs sm:text-sm'><div><div className='font-bold text-[#111827]'>{line.qty}x {line.item}</div><div className='text-xs text-gray-500'>{line.spec}</div></div><div className='font-extrabold shrink-0'>{fmtNaira(line.totalNGN)}</div></div>; })}</div>
            </div>
            <ul className='bg-emerald-50/70 rounded-2xl p-4 space-y-1.5 text-xs text-emerald-950'>{plan.engineeringNotes.map(function(n) { return <li key={n}>✓ {n}</li>; })}</ul>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
              <button type='button' onClick={startPaystack} className='py-3.5 px-5 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs sm:text-sm font-bold'>Pay Online via Paystack</button>
              <button type='button' onClick={sendQuote} className='py-3.5 px-5 rounded-full bg-white border border-black/15 text-[#111827] text-xs sm:text-sm font-bold'>Get Official NGN Quote</button>
              <button type='button' onClick={function() { if (onTalkToAgent) onTalkToAgent('Solar Calculator Result: ' + plan.recommendedKitName + ' (' + fmtNaira(includeInstall ? plan.turnkeyTotalNGN : plan.equipmentTotalNGN) + ') in ' + plan.city); }} className='py-3.5 px-5 rounded-full bg-[#111827] text-white text-xs sm:text-sm font-bold'>Call Solar Expert</button>
            </div>
            {quoteStatus && <div className='p-3 rounded-2xl bg-emerald-50 text-emerald-900 text-xs flex justify-between items-center'><span>{quoteStatus.text}</span>{quoteStatus.url && <a href={quoteStatus.url} target='_blank' rel='noreferrer' className='font-bold underline'>Open on WhatsApp →</a>}</div>}
          </div>
        )}
        <div className='space-y-5'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /><span className='text-[11px] font-mono tracking-[0.22em] uppercase text-[#4B6358]'>TRY THESE EXAMPLES</span><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /></div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>{EXAMPLES.map(function(ex) { return <button key={ex} type='button' onClick={function() { setText(ex); runCalc(ex); }} className='text-left bg-white hover:border-emerald-600/40 rounded-2xl p-5 border border-emerald-900/10 shadow-sm transition flex gap-3 items-start'><span className='text-amber-600 font-bold mt-0.5'>›</span><span className='text-xs sm:text-sm text-[#1F2937] leading-relaxed'>{ex}</span></button>; })}</div>
        </div>
        <div className='space-y-5'>
          <div className='flex items-center gap-4 justify-center'><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /><span className='text-[11px] font-mono tracking-[0.22em] uppercase text-[#4B6358]'>HOW IT WORKS</span><span className='h-px flex-1 max-w-[120px] bg-emerald-900/15' /></div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className='bg-white rounded-2xl p-6 border border-emerald-900/10 space-y-3'><span className='inline-block px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#047857] font-mono text-xs font-bold'>01</span><h4 className='text-lg font-bold text-[#111827]'>Describe</h4><p className='text-xs sm:text-sm text-gray-600 leading-relaxed'>List your appliances in plain English. No engineering degree required.</p></div>
            <div className='bg-white rounded-2xl p-6 border border-emerald-900/10 space-y-3'><span className='inline-block px-2.5 py-1 rounded-lg bg-[#FCECE8] text-[#C2410C] font-mono text-xs font-bold'>02</span><h4 className='text-lg font-bold text-[#111827]'>Calculate</h4><p className='text-xs sm:text-sm text-gray-600 leading-relaxed'>Our AI sizes your inverter, batteries and panels using Nigerian-specific wattage data.</p></div>
            <div className='bg-white rounded-2xl p-6 border border-emerald-900/10 space-y-3'><span className='inline-block px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#047857] font-mono text-xs font-bold'>03</span><h4 className='text-lg font-bold text-[#111827]'>Connect</h4><p className='text-xs sm:text-sm text-gray-600 leading-relaxed'>Get a full NGN breakdown and speak to a NAESCO-certified local installer.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
