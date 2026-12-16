'use client';
import { useEffect, useState } from 'react';
export interface SlideSpecRef { code: string; label: string; title: string; desc: string; metrics: { k: string; v: string }[]; }
export interface HeroSlideItem { id: string; layout: 'overview' | 'capacity' | 'callout' | 'metrics'; tag: string; headline: string; highlight: string; statValue?: string; subtitle: string; telemetry: string; glow: string; image: string; imgTransform: string; gridSpecs?: { label: string; value: string; accent?: boolean }[]; refs: SlideSpecRef[]; }
interface Props { slides: HeroSlideItem[]; theme: 'solar' | 'generators'; onPrimaryAction: () => void; onAgentAction: () => void; primaryLabel: string; }
export default function TursanHeroSlider({ slides, theme, onPrimaryAction, onAgentAction, primaryLabel }: Props) {
  const [idx, setIdx] = useState(0);
  const [play, setPlay] = useState(true);
  const [prog, setProg] = useState(0);
  const isSolar = theme === 'solar';
  const go = function(n: number) { setIdx(((n % slides.length) + slides.length) % slides.length); setProg(0); };
  useEffect(function() {
    if (!play) return;
    const t = setInterval(function() { setProg(function(p) { if (p + 1.5 >= 100) { setIdx(function(c) { return (c + 1) % slides.length; }); return 0; } return p + 1.5; }); }, 90);
    return function() { clearInterval(t); };
  }, [play, slides.length]);
  const s = slides[idx];
  return (
    <section className='relative overflow-hidden bg-white border-b border-black/10 min-h-[calc(100vh-64px)] flex flex-col justify-between'>
      <div className='pointer-events-none absolute inset-0 opacity-35' style={{ background: s.glow }} />
      <div className='relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-8 lg:py-12'>
        <div className='w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center'>
          <div className='lg:col-span-6 space-y-5 text-left'>
            <div className={'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ' + (isSolar ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-red-50 border-red-200 text-red-800')}>
              <span className={'w-2 h-2 rounded-full ' + (isSolar ? 'bg-amber-500' : 'bg-red-600')} />
              <span>{isSolar ? 'SunGrid NG • Reliable 24/7 Solar Power' : 'NaijaPower.NG • Tested Soundproof Generators'}</span>
            </div>
            <h1 className='text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-[#111827]'>
              {s.headline} <span className={'block mt-1 ' + (isSolar ? 'text-amber-600' : 'text-red-600')}>{s.highlight}</span>
            </h1>
            <p className='text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl'>{s.subtitle}</p>
            <div className='flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#374151]'>
              <span>✓ {isSolar ? 'Pay on Delivery in Lagos' : 'Load Tested Before Delivery'}</span>
              <span>✓ {isSolar ? '2-5 Year Warranty' : '100% Pure Copper Coil'}</span>
              <span>✓ Nationwide Delivery</span>
            </div>
            <div className='flex flex-wrap items-center gap-3 pt-2'>
              <button type='button' onClick={onPrimaryAction} className={'h-12 px-7 rounded-full text-sm sm:text-base font-semibold text-white shadow-sm ' + (isSolar ? 'bg-[#111827] hover:bg-black' : 'bg-red-600 hover:bg-red-700')}>{primaryLabel}</button>
              <button type='button' onClick={onAgentAction} className='h-12 px-6 rounded-full bg-white hover:bg-gray-50 border border-black/15 text-[#111827] text-sm sm:text-base font-semibold inline-flex items-center gap-2.5'>
                <span className='w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse' />Talk to Sales Agent
              </button>
            </div>
          </div>
          <div className='lg:col-span-6 w-full'>
            <div className='bg-[#F9FAFB] rounded-3xl border border-black/10 p-3 sm:p-4 shadow-sm'>
              <div className='relative w-full h-[290px] sm:h-[370px] lg:h-[430px] rounded-2xl overflow-hidden bg-white'>
                <img src={s.image} alt={s.headline} className='w-full h-full object-cover object-center' />
              </div>
              <div className='mt-3 px-2 pt-2 pb-1 flex items-center justify-between gap-4'>
                <div className='min-w-0'><div className='text-xs text-gray-500'>Featured Product Showcase</div><div className='text-sm font-semibold text-[#111827] truncate'>{s.headline} - {s.highlight}</div></div>
                <button type='button' onClick={onAgentAction} className='shrink-0 px-4 py-2 rounded-full bg-white border border-black/10 text-xs font-semibold'>Ask Price &amp; Size →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='relative z-10 w-full max-w-7xl mx-auto px-4 pb-5 flex justify-center'>
        <div className='bg-white border border-black/10 rounded-full px-3 py-1.5 flex items-center gap-2.5'>
          <button type='button' onClick={function() { setPlay(function(p) { return !p; }); }} className='w-7 h-7 rounded-full bg-gray-100 text-[10px] font-bold'>{play ? '❚❚' : '▶'}</button>
          <button type='button' onClick={function() { go(idx - 1); }} className='w-7 h-7 rounded-full hover:bg-gray-100 text-sm font-bold'>‹</button>
          <div className='flex items-center gap-1.5 px-1'>{slides.map(function(item, i) { return <button key={item.id} type='button' onClick={function() { go(i); }} className={'h-1.5 rounded-full overflow-hidden bg-black/15 transition-all ' + (i === idx ? 'w-9' : 'w-2')}>{i === idx && <span className={'block h-full ' + (isSolar ? 'bg-amber-500' : 'bg-red-600')} style={{ width: prog + '%' }} />}</button>; })}</div>
          <button type='button' onClick={function() { go(idx + 1); }} className='w-7 h-7 rounded-full hover:bg-gray-100 text-sm font-bold'>›</button>
        </div>
      </div>
    </section>
  );
}
