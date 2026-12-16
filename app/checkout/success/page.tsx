'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
function VerifyBody() {
  const params = useSearchParams();
  const ref = params.get('reference') || params.get('trxref') || '';
  const [loading, setLoading] = useState(true);
  const [res, setRes] = useState<any>(null);
  useEffect(function() {
    if (!ref) { setLoading(false); return; }
    fetch('/api/paystack/verify?reference=' + encodeURIComponent(ref)).then(function(r) { return r.json(); }).then(function(d) { setRes(d); setLoading(false); }).catch(function() { setLoading(false); });
  }, [ref]);
  if (loading) return <div className='max-w-lg mx-auto my-20 p-8 bg-white rounded-3xl border text-center'>Confirming Paystack Payment...</div>;
  const ok = res?.verified;
  return (<div className='max-w-lg mx-auto my-16 px-4'><div className='bg-white rounded-3xl border border-black/10 p-8 space-y-5'><h1 className='text-2xl font-bold'>{ok ? 'Payment Confirmed' : 'Payment Pending'}</h1><p className='text-xs font-mono text-gray-500'>Ref: {ref || 'N/A'}</p>{res && <div className='bg-gray-50 rounded-2xl p-4 space-y-2 text-sm'><div className='flex justify-between'><span>Item</span><span className='font-semibold'>{res.metadata?.productName || 'Order'}</span></div><div className='flex justify-between'><span>Amount</span><span className='font-bold text-emerald-700'>\u20A6{(res.amountNGN || 0).toLocaleString('en-NG')}</span></div></div>}<Link href='/' className='block w-full text-center py-3 rounded-full bg-black text-white text-sm font-semibold'>Back to Storefront</Link></div></div>);
}
export default function CheckoutSuccessPage() { return <Suspense fallback={<div className='p-12 text-center'>Loading...</div>}><VerifyBody /></Suspense>; }
