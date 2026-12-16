'use client';
import { useEffect, useState } from 'react';
import { LiveKitRoom, RoomAudioRenderer, useConnectionState, useLocalParticipant, useRoomContext } from '@livekit/components-react';
import { ConnectionState, RoomEvent } from 'livekit-client';
interface Props { isOpen: boolean; onClose: () => void; niche: 'solar' | 'generators' | 'realestate'; brandName: string; productContext?: string; }
interface Card { type: 'paystack_payment' | 'quote_sent'; productName: string; amountNGN: number; authorization_url?: string; reference?: string; quoteId?: string; whatsappUrl?: string; paid?: boolean; }
const INFO: Record<Props['niche'], { role: string; greeting: string; initials: string }> = {
  solar: { role: 'AI Solar Sales Specialist', greeting: 'Welcome to SunGrid NG. Tell me what appliances you want to run and your city, and I can recommend the right solar setup, send a quote, or generate your Paystack link.', initials: 'SG' },
  generators: { role: 'AI Generator Sales Specialist', greeting: 'Welcome to NaijaPower.NG. Tell me what you want to power or the kVA size you need, and I will quote our tested units and generate your Paystack link.', initials: 'NP' },
  realestate: { role: 'AI Property Acquisition Advisor', greeting: 'Welcome to Havenly Nigeria. Share your preferred area and budget - I will walk you through our verified C of O properties and book your inspection.', initials: 'HN' }
};
function CallScreen({ brandName, niche, onEndCall }: { brandName: string; niche: Props['niche']; onEndCall: () => void }) {
  const room = useRoomContext(), state = useConnectionState(), { isMicrophoneEnabled, localParticipant } = useLocalParticipant();
  const [secs, setSecs] = useState(0), [card, setCard] = useState<Card | null>(null);
  const connected = state === ConnectionState.Connected, info = INFO[niche];
  useEffect(function() { if (!connected) return; const t = setInterval(function() { setSecs(function(s) { return s + 1; }); }, 1000); return function() { clearInterval(t); }; }, [connected]);
  useEffect(function() {
    const onData = function(p: Uint8Array) { try { const m = JSON.parse(new TextDecoder().decode(p)); if (m?.type === 'paystack_payment' || m?.type === 'quote_sent') setCard({ ...m, paid: false }); } catch {} };
    room.on(RoomEvent.DataReceived, onData); return function() { room.off(RoomEvent.DataReceived, onData); };
  }, [room]);
  useEffect(function() {
    if (!card || card.type !== 'paystack_payment' || !card.reference || card.paid) return;
    const poll = setInterval(async function() {
      try {
        const r = await fetch('/api/paystack/verify?reference=' + encodeURIComponent(card.reference!)); const d = await r.json();
        if (d?.verified) { setCard(function(prev) { return prev ? { ...prev, paid: true } : null; }); room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify({ type: 'payment_confirmed', reference: card.reference, productName: card.productName, amountNGN: card.amountNGN })), { reliable: true }); }
      } catch {}
    }, 3500);
    return function() { clearInterval(poll); };
  }, [card, room]);
  return (
    <div className='bg-[#0B141A] text-white rounded-2xl overflow-hidden flex flex-col justify-between min-h-[470px] p-6'>
      <div className='text-center space-y-1'><div className='text-[11px] font-mono uppercase tracking-widest text-emerald-400'>{connected ? 'Live AI Sales Call' : 'Connecting...'}</div><h3 className='text-xl font-bold pt-1'>{brandName}</h3><p className='text-xs text-slate-400'>{info.role}</p><p className='font-mono text-sm text-emerald-300 pt-1'>{connected ? String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0') : 'Ringing...'}</p></div>
      <div className='flex flex-col items-center my-5 space-y-4'>
        <div className='w-16 h-16 rounded-full bg-emerald-700 border-2 border-emerald-400 flex items-center justify-center text-xl font-extrabold'>{info.initials}</div>
        {card ? <div className='w-full bg-white text-[#111827] rounded-2xl p-4 space-y-3'><div className='flex justify-between items-center'><span className='text-[11px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full'>{card.paid ? '✓ Payment Confirmed' : card.type === 'paystack_payment' ? 'Paystack Checkout Ready' : 'Quote ' + (card.quoteId || '')}</span><span className='text-sm font-extrabold'>₦{(card.amountNGN || 0).toLocaleString('en-NG')}</span></div><p className='text-xs font-semibold'>{card.productName}</p>{card.type === 'paystack_payment' && card.authorization_url && !card.paid && <a href={card.authorization_url} target='_blank' rel='noreferrer' className='block w-full text-center py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold'>Complete Paystack Payment →</a>}{card.type === 'quote_sent' && card.whatsappUrl && <a href={card.whatsappUrl} target='_blank' rel='noreferrer' className='block w-full text-center py-2.5 rounded-xl bg-black text-white text-xs font-bold'>Open Official Quote →</a>}</div> : <div className='bg-white/5 border border-white/10 rounded-xl p-3.5 text-center max-w-xs'><p className='text-xs text-slate-200 leading-relaxed'>&ldquo;{info.greeting}&rdquo;</p></div>}
      </div>
      <div className='flex justify-center gap-5'><button type='button' onClick={function() { localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled); }} className={'px-5 py-3 rounded-full text-xs font-semibold ' + (isMicrophoneEnabled ? 'bg-white/10 text-white' : 'bg-amber-500 text-black')}>{isMicrophoneEnabled ? 'Mute' : 'Unmute'}</button><button type='button' onClick={onEndCall} className='px-6 py-3 rounded-full bg-red-600 text-white text-xs font-bold'>End Call</button></div>
    </div>
  );
}
export default function VoiceAgentModal({ isOpen, onClose, niche, brandName, productContext }: Props) {
  const [token, setToken] = useState<string | null>(null), [error, setError] = useState<string | null>(null);
  useEffect(function() {
    if (!isOpen) { setToken(null); setError(null); return; }
    fetch('/api/livekit-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ niche, brandName, productContext }) }).then(function(r) { return r.ok ? r.json() : Promise.reject(); }).then(function(d) { setToken(d.token); }).catch(function() { setError('Could not connect to AI Agent.'); });
  }, [isOpen, niche, brandName, productContext]);
  if (!isOpen) return null;
  return (<div className='fixed inset-0 z-50 flex items-center justify-center p-4'><div onClick={onClose} className='absolute inset-0 bg-black/75 backdrop-blur-sm' /><div className='relative max-w-sm w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0B141A]'>{error && <div className='p-6 text-center space-y-3'><p className='text-xs text-red-400'>{error}</p><button onClick={onClose} className='px-4 py-2 bg-white/10 text-white text-xs rounded-lg'>Close</button></div>}{!error && !token && <div className='py-20 text-center text-white space-y-3'><div className='w-16 h-16 mx-auto rounded-full bg-emerald-700/40 border border-emerald-500 animate-pulse flex items-center justify-center font-bold'>{INFO[niche].initials}</div><p className='text-xs font-mono uppercase text-emerald-400'>Connecting to {brandName}...</p></div>}{token && <LiveKitRoom serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL} token={token} connect={true} audio={true} video={false} onDisconnected={onClose}><RoomAudioRenderer /><CallScreen brandName={brandName} niche={niche} onEndCall={onClose} /></LiveKitRoom>}</div></div>);
}
