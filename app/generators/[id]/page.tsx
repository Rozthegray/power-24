"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { GENERATOR_PRODUCTS, formatNaira } from "@/lib/catalog";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer from "@/components/CheckoutDrawer";

export default function GeneratorDetailPage() {
  const params = useParams();
  const gen = GENERATOR_PRODUCTS.find((g) => g.id === params.id) || GENERATOR_PRODUCTS[0];
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="border-b border-neutral-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/generators" className="font-mono text-xs font-bold uppercase text-red-700 hover:underline">
            ← Back to Generator Inventory
          </Link>
          <button onClick={() => setAgentOpen(true)} className="px-4 py-2 bg-red-600 text-white font-mono text-xs font-bold uppercase rounded-sm">
            Call 24/7 AI Engineer
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <img src={gen.image} alt={gen.name} className="w-full h-96 object-cover rounded-sm border border-neutral-200" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block px-2.5 py-1 bg-red-100 text-red-700 font-mono text-xs font-bold uppercase rounded-sm">
            {gen.kva} • {gen.condition} • {gen.location}
          </span>
          <h1 className="text-3xl font-extrabold">{gen.name}</h1>
          <p className="font-mono text-3xl font-extrabold text-red-700">{formatNaira(gen.price)}</p>
          <p className="text-sm text-neutral-600 leading-relaxed">{gen.description}</p>

          <div className="border-t border-neutral-200 pt-4">
            <h2 className="font-mono text-xs font-bold uppercase text-neutral-500 mb-3">Engineering Specs &amp; Benefits</h2>
            <ul className="space-y-2 text-sm text-neutral-800">
              {gen.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-600 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button onClick={() => setCheckoutOpen(true)} className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-sm">
              Order Now (Paystack / WhatsApp)
            </button>
            <button onClick={() => setAgentOpen(true)} className="py-3.5 px-5 border-2 border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white font-mono text-xs font-bold uppercase rounded-sm">
              Speak to AI Sizing Desk
            </button>
          </div>
        </div>
      </main>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={[{ id: gen.id, name: gen.name, price: gen.price, qty: 1 }]}
        brandName="NaijaPower.NG"
        whatsappNumber="2348000002470"
        theme="generators"
        checkoutLabel="Generator Order Checkout"
      />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="generators" brandName="NaijaPower.NG" />
    </div>
  );
}
