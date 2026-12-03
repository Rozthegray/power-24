"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SOLAR_PRODUCTS, formatNaira } from "@/lib/catalog";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer from "@/components/CheckoutDrawer";

export default function SolarDetailPage() {
  const params = useParams();
  const product = SOLAR_PRODUCTS.find((p) => p.id === params.id) || SOLAR_PRODUCTS[0];
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/solar" className="text-xs font-bold uppercase tracking-wider text-emerald-800 hover:underline">
            ← Back to Solar Store
          </Link>
          <button onClick={() => setAgentOpen(true)} className="px-4 py-2 rounded-sm bg-amber-400 text-slate-950 text-xs font-extrabold">
            Ask 24/7 AI Engineer
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded-sm border border-slate-200" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase rounded-sm">
            {product.category} • {product.condition} • {product.location}
          </span>
          <h1 className="text-3xl font-extrabold text-slate-950">{product.name}</h1>
          <p className="text-3xl font-extrabold text-amber-600">{formatNaira(product.price)}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Key Benefits &amp; Specs</h2>
            <ul className="space-y-2 text-sm text-slate-800">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button onClick={() => setCheckoutOpen(true)} className="flex-1 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-sm">
              Buy Now (Paystack / WhatsApp)
            </button>
            <button onClick={() => setAgentOpen(true)} className="py-3.5 px-5 border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white font-bold text-xs uppercase tracking-wider rounded-sm">
              Call 24/7 AI Agent
            </button>
          </div>
        </div>
      </main>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={[{ id: product.id, name: product.name, price: product.price, qty: 1 }]}
        brandName="SunGrid NG"
        whatsappNumber="2348007864743"
        theme="solar"
        checkoutLabel="Solar Direct Checkout"
      />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="solar" brandName="SunGrid NG" />
    </div>
  );
}
