import { AccessToken, RoomAgentDispatch, RoomConfiguration } from 'livekit-server-sdk';
import { NextRequest, NextResponse } from 'next/server';
const MAP = {
  solar: { agent: 'power24-solar-agent', brand: 'SunGrid NG', name: 'Tunde' },
  generators: { agent: 'power24-generator-agent', brand: 'NaijaPower.NG', name: 'Emeka' },
  realestate: { agent: 'power24-realestate-agent', brand: 'Havenly Nigeria', name: 'Amaka' }
};
export async function POST(req: NextRequest) {
  try {
    const key = process.env.LIVEKIT_API_KEY, sec = process.env.LIVEKIT_API_SECRET;
    const rawUrl = (process.env.LIVEKIT_URL || process.env.NEXT_PUBLIC_LIVEKIT_URL || '').trim();
    if (!key || !sec) return NextResponse.json({ error: 'Missing LIVEKIT_API_KEY or LIVEKIT_API_SECRET on server.' }, { status: 500 });
    if (!rawUrl) return NextResponse.json({ error: 'Missing LIVEKIT_URL / NEXT_PUBLIC_LIVEKIT_URL on server.' }, { status: 500 });
    const serverUrl = rawUrl.replace('https://','wss://').replace('http://','ws://');
    const b = await req.json().catch(function() { return {}; });
    const r = String(b?.niche || 'solar').toLowerCase();
    const niche = (r === 'generators' || r === 'realestate') ? r : 'solar';
    const cfg = MAP[niche];
    const brandName = String(b?.brandName || cfg.brand);
    const productContext = typeof b?.productContext === 'string' ? b.productContext.slice(0, 600) : '';
    const roomName = niche + '-call-' + Date.now();
    const meta = JSON.stringify({ niche, brandName, specialist: cfg.name, productContext });
    const at = new AccessToken(key, sec, { identity: 'buyer-' + Math.floor(Math.random() * 99999), metadata: meta });
    at.addGrant({ roomJoin: true, room: roomName, canPublish: true, canSubscribe: true, canPublishData: true });
    at.roomConfig = new RoomConfiguration({ agents: [new RoomAgentDispatch({ agentName: cfg.agent, metadata: meta })] });
    return NextResponse.json({ token: await at.toJwt(), serverUrl, roomName, niche, brandName, specialist: cfg.name, agentName: cfg.agent });
  } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Token error' }, { status: 500 }); }
}
