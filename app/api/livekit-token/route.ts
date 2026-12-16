import { AccessToken, RoomAgentDispatch, RoomConfiguration } from 'livekit-server-sdk';
import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.LIVEKIT_API_KEY, apiSecret = process.env.LIVEKIT_API_SECRET;
    if (!apiKey || !apiSecret) return NextResponse.json({ error: 'Missing LiveKit keys' }, { status: 500 });
    const body = await req.json().catch(function() { return {}; });
    const raw = String(body?.niche || 'solar').toLowerCase();
    const niche = raw === 'generators' || raw === 'realestate' ? raw : 'solar';
    const agentMap: Record<string, string> = { solar: 'power24-solar-agent', generators: 'power24-generator-agent', realestate: 'power24-realestate-agent' };
    const brandMap: Record<string, string> = { solar: 'SunGrid NG', generators: 'NaijaPower.NG', realestate: 'Havenly Nigeria' };
    const brandName = String(body?.brandName || brandMap[niche]);
    const productContext = typeof body?.productContext === 'string' ? body.productContext : '';
    const roomName = niche + '-demo-' + Date.now();
    const meta = JSON.stringify({ niche, brandName, productContext });
    const at = new AccessToken(apiKey, apiSecret, { identity: 'prospect-' + Math.floor(Math.random() * 10000), metadata: meta });
    at.addGrant({ roomJoin: true, room: roomName, canPublish: true, canSubscribe: true, canPublishData: true });
    at.roomConfig = new RoomConfiguration({ agents: [new RoomAgentDispatch({ agentName: agentMap[niche], metadata: meta })] });
    return NextResponse.json({ token: await at.toJwt(), roomName, niche, brandName, agentName: agentMap[niche] });
  } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Token error' }, { status: 500 }); }
}
