'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { REAL_ESTATE_LISTINGS, formatNaira } from '@/lib/catalog';
import ProductDetailsSuite from '@/components/ProductDetailsSuite';
import VoiceAgentModal from '@/components/VoiceAgentModal';
export default function REDetail() {
  const params = useParams();
  const h: any = REAL_ESTATE_LISTINGS.find(function(x) { return x.id === String(params?.id || ''); }) || REAL_ESTATE_LISTINGS[0];
  const [open, setOpen] = useState(false);
  return (<main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'><Link href='/realestate' className='text-sm text-gray-600 hover:text-black'>← Back to Havenly Nigeria</Link><div className='grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start'><div className='lg:col-span-6'><div className='aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 border'><img src={h.image} alt={h.title} className='w-full h-full object-cover' /></div></div><div className='lg:col-span-6 space-y-3'><span className='px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold'>{h.titleDoc}</span><h1 className='text-3xl sm:text-4xl font-bold'>{h.title}</h1><div className='text-3xl font-extrabold'>{formatNaira(h.priceNGN)}</div><p className='text-sm text-gray-600'>{h.location}, {h.region}</p></div></div><ProductDetailsSuite niche='realestate' productId={h.id} productName={h.title} basePrice={h.priceNGN} inspectionOrDepositPrice={h.inspectionFeeNGN} description={h.description} benefits={h.benefits || []} location={h.location + ', ' + h.region} condition={h.titleDoc} specLabel={h.beds + ' Beds'} onTalkToAgent={function() { setOpen(true); }} /><VoiceAgentModal isOpen={open} onClose={function() { setOpen(false); }} niche='realestate' brandName='Havenly Nigeria' productContext={'Viewing ' + h.title + ' (' + formatNaira(h.priceNGN) + ')'} /></main>);
}
