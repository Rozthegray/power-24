import { AccessToken } from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;

    if (!apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "Missing LIVEKIT_API_KEY or LIVEKIT_API_SECRET on server" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const niche = body?.niche || "solar";
    const roomName = `${niche}-demo-${Date.now()}`;

    const at = new AccessToken(apiKey, apiSecret, {
      identity: `prospect-${Math.floor(Math.random() * 10000)}`,
    });

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
    });
    at.metadata = JSON.stringify({ niche });

    return NextResponse.json({ token: await at.toJwt(), roomName });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
