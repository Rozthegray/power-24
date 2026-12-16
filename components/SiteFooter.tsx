'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function SiteFooter() {
  const p = usePathname() || '/';
  const y = new Date().getFullYear();
  if (p.startsWith('/solar')) return (
    <footer className='bg-[#FFFBEB] border-t border-amber-200 text-[#111827]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-xs'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-amber-200'>
          <div><div className='font-bold text-amber-700'>Silent 24/7 Power</div><p className='text-gray-600 mt-1'>No generator noise or fuel queues with long-life lithium batteries.</p></div>
          <div><div className='font-bold'>Pay on Delivery (Lagos)</div><p className='text-gray-600 mt-1'>Inspect original seals at your home or office before paying.</p></div>
          <div><div className='font-bold'>2-5 Year Warranty</div><p className='text-gray-600 mt-1'>Official manufacturer replacement &amp; service warranty.</p></div>
          <div><div className='font-bold'>24/7 Solar Advisor</div><p className='text-gray-600 mt-1'>Call anytime to match your ACs, freezer, and TVs to the right kit.</p></div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-8'>
          <div className='space-y-2'><div className='font-extrabold text-sm text-amber-700'>SUNGRID NG</div><p className='text-gray-600'>Clean, reliable solar systems for Nigerian homes, shops, and offices.</p></div>
          <div className='space-y-2'><div className='font-bold'>Solar Store</div><Link href='/solar' className='block text-gray-600'>Hybrid Inverters</Link><Link href='/solar' className='block text-gray-600'>Lithium Batteries</Link><Link href='/solar' className='block text-gray-600'>Complete Home Kits</Link></div>
          <div className='space-y-2'><div className='font-bold'>Showrooms</div><p className='text-gray-600'>Lekki / Ajah, Lagos</p><p className='text-gray-600'>Ikeja &amp; Isolo, Lagos</p><p className='text-gray-600'>Garki 1, Abuja</p></div>
          <div className='space-y-2'><div className='font-bold'>Other Divisions</div><Link href='/generators' className='block text-gray-600'>NaijaPower.NG Generators</Link><Link href='/realestate' className='block text-gray-600'>Havenly Nigeria Homes</Link></div>
        </div>
        <div className='pt-6 border-t border-amber-200 flex justify-between text-gray-600'><span>© {y} SunGrid NG • Solar Division of Power-24 Nigeria.</span><span>Paystack Verified • NGN (₦)</span></div>
      </div>
    </footer>
  );
  if (p.startsWith('/generators')) return (
    <footer className='bg-[#111315] border-t border-white/10 text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-xs'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/10'>
          <div><div className='font-bold text-red-500'>Tested Before Delivery</div><p className='text-zinc-400 mt-1'>Every generator passes full load testing at our yard before dispatch.</p></div>
          <div><div className='font-bold'>100% Copper Alternator</div><p className='text-zinc-400 mt-1'>Heavy-duty windings built for continuous daily operation.</p></div>
          <div><div className='font-bold'>Auto Changeover &amp; Delivery</div><p className='text-zinc-400 mt-1'>Crane offloading and ATS panels available nationwide.</p></div>
          <div><div className='font-bold'>24/7 Generator Desk</div><p className='text-zinc-400 mt-1'>Speak with our specialist to pick the exact kVA size for your site.</p></div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-8'>
          <div className='space-y-2'><div className='font-extrabold text-sm text-red-500'>NAIJAPOWER.NG</div><p className='text-zinc-400'>Soundproof Perkins, FG Wilson &amp; CAT diesel generators for homes and businesses.</p></div>
          <div className='space-y-2'><div className='font-bold'>Generator Sizes</div><Link href='/generators' className='block text-zinc-400'>15kVA - 60kVA Compact</Link><Link href='/generators' className='block text-zinc-400'>100kVA - 250kVA Business</Link><Link href='/generators' className='block text-zinc-400'>300kVA - 1000kVA Industrial</Link></div>
          <div className='space-y-2'><div className='font-bold'>Inspection Yards</div><p className='text-zinc-400'>Ojo Heavy Yard, Lagos</p><p className='text-zinc-400'>Ikeja Industrial Yard, Lagos</p><p className='text-zinc-400'>Wuse Hub, Abuja</p></div>
          <div className='space-y-2'><div className='font-bold'>Other Divisions</div><Link href='/solar' className='block text-zinc-400'>SunGrid NG Solar</Link><Link href='/realestate' className='block text-zinc-400'>Havenly Nigeria Homes</Link></div>
        </div>
        <div className='pt-6 border-t border-white/10 flex justify-between text-zinc-400'><span>© {y} NaijaPower.NG • Generator Division of Power-24 Nigeria.</span><span>Soundproof Spec • NGN (₦)</span></div>
      </div>
    </footer>
  );
  if (p.startsWith('/realestate')) return (
    <footer className='bg-[#F5F3EE] border-t border-stone-300 text-[#1C1917]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-xs'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-stone-300'>
          <div><div className='font-bold text-emerald-700'>Verified C of O Titles</div><p className='text-stone-600 mt-1'>Every property is vetted for Certificate of Occupancy or Governor Consent.</p></div>
          <div><div className='font-bold'>Physical &amp; Video Tours</div><p className='text-stone-600 mt-1'>Book an on-site visit or live WhatsApp inspection with verified agents.</p></div>
          <div><div className='font-bold'>Flexible Payment Plans</div><p className='text-stone-600 mt-1'>Outright purchase and milestone payment schedules on select estates.</p></div>
          <div><div className='font-bold'>24/7 Property Advisor</div><p className='text-stone-600 mt-1'>Shortlist homes in Ikoyi, Lekki, VI, and Abuja matching your budget.</p></div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-8'>
          <div className='space-y-2'><div className='font-extrabold text-sm text-emerald-800'>HAVENLY NIGERIA</div><p className='text-stone-600'>Verified luxury duplexes, apartments, and investment properties across Lagos and Abuja.</p></div>
          <div className='space-y-2'><div className='font-bold'>Prime Locations</div><Link href='/realestate' className='block text-stone-600'>Ikoyi &amp; Victoria Island</Link><Link href='/realestate' className='block text-stone-600'>Lekki Phase 1 &amp; Chevron</Link><Link href='/realestate' className='block text-stone-600'>Maitama &amp; Asokoro, Abuja</Link></div>
          <div className='space-y-2'><div className='font-bold'>Client Advisory</div><p className='text-stone-600'>Title Document Verification</p><p className='text-stone-600'>Diaspora Proxy Inspections</p><p className='text-stone-600'>Escrow Booking Protection</p></div>
          <div className='space-y-2'><div className='font-bold'>Other Divisions</div><Link href='/solar' className='block text-stone-600'>SunGrid NG Home Solar</Link><Link href='/generators' className='block text-stone-600'>NaijaPower.NG Generators</Link></div>
        </div>
        <div className='pt-6 border-t border-stone-300 flex justify-between text-stone-600'><span>© {y} Havenly Nigeria • Real Estate Division of Power-24 Nigeria.</span><span>Verified Titles • NGN (₦)</span></div>
      </div>
    </footer>
  );
  return (<footer className='bg-[#F9FAFB] border-t border-black/10 text-[#111827]'><div className='max-w-7xl mx-auto px-4 py-10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-gray-600'><div className='font-bold text-[#111827]'>POWER-24 NIGERIA - Solar • Generators • Real Estate</div><div className='flex gap-5'><Link href='/solar'>SunGrid NG</Link><Link href='/generators'>NaijaPower.NG</Link><Link href='/realestate'>Havenly Nigeria</Link></div></div></footer>);
}
