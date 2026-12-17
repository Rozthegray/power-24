'use client';
import { useEffect, useState } from 'react';
import { LiveKitRoom, RoomAudioRenderer, useConnectionState, useLocalParticipant, useRemoteParticipants, useRoomContext } from '@livekit/components-react';
import { ConnectionState, RoomEvent } from 'livekit-client';
interface Props { isOpen: boolean; onClose: () => void; niche: 'solar' | 'generators' | 'realestate'; brandName: string; productContext?: string; }
interface Conn { token: string; serverUrl: string; agentName: string; }
interface Card { type: 'paystack_payment' | 'quote_sent'; productName: string; amountNGN: number; authorization_url?: string; reference?: string; quoteId?: string; whatsappUrl?: string; paid?: boolean; }
const INFO: Record<Props['niche'], { name: string; role: string; greeting: string; init: string; ring: string; badge: string; dot: string }> = {
  solar: { name: 'Tunde', role: 'Senior Solar Sizing Engineer', greeting: 'Hi, I am Tunde from SunGrid NG. Share your appliances and city - I will size your solar kit, give real Naira pricing, or send your Paystack link.', init: 'T', ring: 'border-emerald-400 bg-emerald-700', badge: 'text-emerald-400', dot: 'bg-emerald-400' },
  generators: { name: 'Emeka', role: 'Soundproof Generator Specialist', greeting: 'Hi, I am Emeka from NaijaPower.NG. Tell me what you want to power or your preferred kVA and I will match a load-tested unit and ATS quote.', init: 'E', ring: 'border-red-400 bg-red-700', badge: 'text-red-400', dot: 'bg-red-400' },
  realestate: { name: 'Amaka', role: 'Property Acquisition Advisor', greeting: 'Hi, I am Amaka from Havenly Nigeria. Tell me your preferred area and budget to explore verified C of O homes and book an inspection.', init: 'A', ring: 'border-teal-400 bg-teal-700', badge: 'text-teal-300', dot: 'bg-teal-400' }
};
function CallScreen({ brandName, niche, agentName, onEndCall, onRetry }: { brandName: string; niche: Props['niche']; agentName: string; onEndCall: () => void; onRetry: () => void }) {
  const room = useRoomContext(), state = useConnectionState(), remotes = useRemoteParticipants();
  const { isMicrophoneEnabled, localParticipant } = useLocalParticipant();
  const [secs, setSecs] = useState(0), [missed, setMissed] = useState(false), [card, setCard] = useState<Card | null>(null);
  const connected = state === ConnectionState.Connected, joined = remotes.length > 0, info = INFO[niche];
  useEffect(function() {
    if (!connected || joined) { setMissed(false); return; }
    const tm = setTimeout(function() { setMissed(true); }, 18000);
    return function() { clearTimeout(tm); };
  }, [connected, joined]);
  useEffect(function() {
    if (!joined) return;
    const t = setInterval(function() { setSecs(function(s) { return s + 1; }); }, 1000);
    return function() { clearInterval(t); };
  }, [joined]);
  useEffect(function() {
    const onData = function(p: Uint8Array) { try { const m = JSON.parse(new TextDecoder().decode(p)); if (m?.type === 'paystack_payment' || m?.type === 'quote_sent') setCard({ ...m, paid: false }); } catch {} };
    room.on(RoomEvent.DataReceived, onData); return function() { room.off(RoomEvent.DataReceived, onData); };
  }, [room]);
  useEffect(function() {
    if (!card || card.type !== 'paystack_payment' || !card.reference || card.paid) return;
    const poll = setInterval(async function() {
      try { const r = await fetch('/api/paystack/verify?reference=' + encodeURIComponent(card.reference!)); const d = await r.json();
        if (d?.verified) { setCard(function(prev) { return prev ? { ...prev, paid: true } : null; }); room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify({ type: 'payment_confirmed', reference: card.reference, productName: card.productName, amountNGN: card.amountNGN })), { reliable: true }); }
      } catch {}
    }, 3500); return function() { clearInterval(poll); };
  }, [card, room]);
  const statusTxt = joined ? 'Live Call with ' + info.name : missed ? info.name + ' Did Not Answer' : connected ? 'Calling ' + info.name + '...' : 'Connecting Audio...';
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <div className='bg-[#0B141A] text-white rounded-2xl overflow-hidden flex flex-col justify-between min-h-[470px] p-6'>
      <div className='text-center space-y-1'>
        <div className={'text-[11px] font-mono uppercase tracking-widest ' + info.badge}>{statusTxt}</div>
        <h3 className='text-xl font-bold pt-1'>{info.name} &bull; {brandName}</h3>
        <p className='text-xs text-slate-400'>{info.role}</p>
        <p className='font-mono text-sm text-emerald-300 pt-1'>{joined ? mm + ':' + ss : missed ? 'Worker Offline' : 'Ringing...'}</p>
      </div>
      <div className='flex flex-col items-center my-5 space-y-4'>
        <div className={'w-16 h-16 rounded-full border-2 flex items-center justify-center text-2xl font-extrabold ' + info.ring + (!joined && !missed ? ' animate-pulse' : '')}>{info.init}</div>
        {missed && !joined ? (
          <div className='bg-amber-500/10 border border-amber-400/30 rounded-xl p-4 text-center space-y-2 max-w-xs'>
            <p className='text-xs text-amber-200 font-semibold'>No voice worker picked up for <span className='font-mono'>{agentName}</span>.</p>
            <p className='text-[11px] text-slate-300'>Start <span className='font-mono'>python run_all_agents.py</span> with matching LiveKit keys, then retry.</p>
          </div>
        ) : card ? (
          <div className='w-full bg-white text-[#111827] rounded-2xl p-4 space-y-3'>
            <div className='flex justify-between items-center'>
              <span className='text-[11px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full'>{card.paid ? 'Paid' : card.type === 'paystack_payment' ? 'Paystack Ready' : 'Quote ' + (card.quoteId || '')}</span>
              <span className='text-sm font-extrabold'>&#8358;{(card.amountNGN || 0).toLocaleString('en-NG')}</span>
            </div>
            <p className='text-xs font-semibold'>{card.productName}</p>
            {card.type === 'paystack_payment' && card.authorization_url && !card.paid && <a href={card.authorization_url} target='_blank' rel='noreferrer' className='block w-full text-center py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold'>Complete Paystack Payment &rarr;</a>}
            {card.type === 'quote_sent' && card.whatsappUrl && <a href={card.whatsappUrl} target='_blank' rel='noreferrer' className='block w-full text-center py-2.5 rounded-xl bg-black text-white text-xs font-bold'>Open Official Quote &rarr;</a>}
          </div>
        ) : (
          <div className='bg-white/5 border border-white/10 rounded-xl p-3.5 text-center max-w-xs'><p className='text-xs text-slate-200 leading-relaxed'>&ldquo;{info.greeting}&rdquo;</p></div>
        )}
      </div>
      <div className='flex justify-center gap-3'>
        {missed && !joined && <button type='button' onClick={onRetry} className='px-5 py-3 rounded-full bg-emerald-600 text-white text-xs font-bold'>Retry Call</button>}
        <button type='button' onClick={function() { localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled); }} className={'px-5 py-3 rounded-full text-xs font-semibold ' + (isMicrophoneEnabled ? 'bg-white/10 text-white' : 'bg-amber-500 text-black')}>{isMicrophoneEnabled ? 'Mute' : 'Unmute'}</button>
        <button type='button' onClick={onEndCall} className='px-6 py-3 rounded-full bg-red-600 text-white text-xs font-bold'>End Call</button>
      </div>
    </div>
  );
}
export default function VoiceAgentModal({ isOpen, onClose, niche, brandName, productContext }: Props) {
  const [conn, setConn] = useState<Conn | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  useEffect(function() {
    if (!isOpen) { setConn(null); setError(null); return; }
    let off = false; setConn(null); setError(null);
    fetch('/api/livekit-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ niche, brandName, productContext }) })
      .then(async function(r) { const d = await r.json(); if (!r.ok) throw new Error(d?.error || 'Token error'); return d; })
      .then(function(d) { if (!off) setConn({ token: d.token, serverUrl: d.serverUrl || process.env.NEXT_PUBLIC_LIVEKIT_URL || '', agentName: d.agentName }); })
      .catch(function(e: unknown) { if (!off) setError(e instanceof Error ? e.message : 'Could not connect.'); });
    return function() { off = true; };
  }, [isOpen, niche, brandName, productContext, retryKey]);
  if (!isOpen) return null;
  const info = INFO[niche];
  const retry = function() { setRetryKey(function(k) { return k + 1; }); };
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div onClick={onClose} className='absolute inset-0 bg-black/75 backdrop-blur-sm' />
      <div className='relative max-w-sm w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0B141A]'>
        {error && <div className='p-6 text-center space-y-3'><p className='text-xs text-red-400'>{error}</p><div className='flex justify-center gap-2'><button type='button' onClick={retry} className='px-4 py-2 bg-emerald-600 text-white text-xs rounded-lg font-semibold'>Retry</button><button type='button' onClick={onClose} className='px-4 py-2 bg-white/10 text-white text-xs rounded-lg'>Close</button></div></div>}
        {!error && !conn && <div className='py-20 text-center text-white space-y-3'><div className={'w-16 h-16 mx-auto rounded-full border-2 animate-pulse flex items-center justify-center text-2xl font-bold ' + info.ring}>{info.init}</div><p className={'text-xs font-mono uppercase ' + info.badge}>Dialing {info.name} ({brandName})...</p></div>}
        {conn && <LiveKitRoom serverUrl={conn.serverUrl} token={conn.token} connect={true} audio={true} video={false} onDisconnected={onClose}><RoomAudioRenderer /><CallScreen brandName={brandName} niche={niche} agentName={conn.agentName} onEndCall={onClose} onRetry={retry} /></LiveKitRoom>}
      </div>
    </div>
  );
}
