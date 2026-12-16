'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { SOLAR_PRODUCTS, formatNaira } from '@/lib/catalog';
import ProductDetailsSuite from '@/components/ProductDetailsSuite';
import VoiceAgentModal from '@/components/VoiceAgentModal';
export default function SolarDetail() {
  const params = useParams();
  const p: any = SOLAR_PRODUCTS.find(function(x) { return x.id === String(params?.id || ''); }) || SOLAR_PRODUCTS[0];
  const imgs: string[] = p.images?.length ? p.images : [p.image];
  const [img, setImg] = useState(imgs[0]);
  const [open, setOpen] = useState(false);
  return (<main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'><Link href='/solar' className='text-sm text-gray-600 hover:text-black'>← Back to SunGrid NG Solar</Link><div className='grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start'><div className='lg:col-span-6 space-y-3'><div className='aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 border'><img src={img || p.image} alt={p.name} className='w-full h-full object-cover' /></div>{imgs.length > 1 && <div className='flex gap-2 overflow-x-auto'>{imgs.map(function(u) { return <button key={u} type='button' onClick={function() { setImg(u); }} className='w-16 h-16 rounded-xl overflow-hidden border shrink-0'><img src={u} alt='' className='w-full h-full object-cover' /></button>; })}</div>}</div><div className='lg:col-span-6 space-y-3'><span className='px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold uppercase'>{p.category}</span><h1 className='text-3xl sm:text-4xl font-bold'>{p.name}</h1><div className='text-3xl font-extrabold'>{formatNaira(p.price)}</div><p className='text-sm text-gray-600'>Location: <strong>{p.location}</strong></p></div></div><ProductDetailsSuite niche='solar' productId={p.id} productName={p.name} basePrice={p.price} description={p.description} benefits={p.benefits || []} location={p.location} condition={p.condition || 'Brand New'} specLabel={String(p.category || '').toUpperCase()} onTalkToAgent={function() { setOpen(true); }} /><VoiceAgentModal isOpen={open} onClose={function() { setOpen(false); }} niche='solar' brandName='SunGrid NG' productContext={'Viewing ' + p.name + ' (' + formatNaira(p.price) + ')'} /></main>);
}
