'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { GENERATOR_PRODUCTS, formatNaira } from '@/lib/catalog';
import ProductDetailsSuite from '@/components/ProductDetailsSuite';
import VoiceAgentModal from '@/components/VoiceAgentModal';
export default function GenDetail() {
  const params = useParams();
  const g: any = GENERATOR_PRODUCTS.find(function(x) { return x.id === String(params?.id || ''); }) || GENERATOR_PRODUCTS[0];
  const imgs: string[] = g.images?.length ? g.images : [g.image];
  const [img, setImg] = useState(imgs[0]);
  const [open, setOpen] = useState(false);
  return (<main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'><Link href='/generators' className='text-sm text-gray-600 hover:text-black'>← Back to NaijaPower.NG</Link><div className='grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start'><div className='lg:col-span-6 space-y-3'><div className='aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 border'><img src={img || g.image} alt={g.name} className='w-full h-full object-cover' /></div>{imgs.length > 1 && <div className='flex gap-2 overflow-x-auto'>{imgs.map(function(u) { return <button key={u} type='button' onClick={function() { setImg(u); }} className='w-16 h-16 rounded-xl overflow-hidden border shrink-0'><img src={u} alt='' className='w-full h-full object-cover' /></button>; })}</div>}</div><div className='lg:col-span-6 space-y-3'><span className='px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-semibold uppercase'>{g.kva} • {g.condition}</span><h1 className='text-3xl sm:text-4xl font-bold'>{g.name}</h1><div className='text-3xl font-extrabold'>{formatNaira(g.price)}</div><p className='text-sm text-gray-600'>Yard: <strong>{g.location}</strong></p></div></div><ProductDetailsSuite niche='generators' productId={g.id} productName={g.name} basePrice={g.price} description={g.description} benefits={g.benefits || []} location={g.location} condition={g.condition || 'Load Tested'} specLabel={g.kva} onTalkToAgent={function() { setOpen(true); }} /><VoiceAgentModal isOpen={open} onClose={function() { setOpen(false); }} niche='generators' brandName='NaijaPower.NG' productContext={'Viewing ' + g.name + ' (' + formatNaira(g.price) + ')'} /></main>);
}
