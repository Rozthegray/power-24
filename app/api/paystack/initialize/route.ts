import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, amountNaira, reference, metadata } = await req.json();
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json({
        demoMode: true,
        reference: reference || `DEMO-${Date.now()}`,
        message: "Demo checkout confirmed (add PAYSTACK_SECRET_KEY in .env.local for live Paystack redirect).",
      });
    }

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email || "customer@sungrid.ng",
        amount: Math.round(Number(amountNaira) * 100),
        currency: "NGN",
        reference: reference || `ORD-${Date.now()}`,
        metadata,
      }),
    });

    const data = await res.json();
    if (!data.status) {
      return NextResponse.json({ error: data.message || "Paystack error" }, { status: 400 });
    }

    return NextResponse.json({
      demoMode: false,
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
    });
  } catch {
    return NextResponse.json({ error: "Unable to initialize Paystack payment" }, { status: 500 });
  }
}
