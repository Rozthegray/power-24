import { AccessToken } from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { niche = "solar" } = await req.json();
    const roomName = `${niche}-demo-${Date.now()}`;

    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY!,
      process.env.LIVEKIT_API_SECRET!,
      { identity: `prospect-${Math.floor(Math.random() * 10000)}` }
    );

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
    });
    at.metadata = JSON.stringify({ niche });

    return NextResponse.json({ token: await at.toJwt(), roomName });
  } catch {
    return NextResponse.json({ error: "Token generation failed" }, { status: 500 });
  }
}
