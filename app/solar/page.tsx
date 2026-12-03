"use client";

import { useState } from "react";
import Link from "next/link";
import { SOLAR_PRODUCTS, SolarProduct, formatNaira } from "@/lib/catalog";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

export default function SolarPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CheckoutItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const filtered = SOLAR_PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchQ = !search.trim() || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const addToCart = (p: SolarProduct) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="bg-amber-400 text-slate-950 text-xs py-2 px-4 font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>Free Lagos &amp; Abuja Delivery Over ₦500,000 • Paystack &amp; Pay on Delivery</span>
          <button onClick={() => setAgentOpen(true)} className="underline underline-offset-4 font-bold">
            Speak to 24/7 AI Solar Engineer
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/solar" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-sm bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold text-sm">SG</div>
            <div>
              <span className="text-xl font-extrabold tracking-tight">Sun<span className="text-amber-500">Grid</span></span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-emerald-700 -mt-1">Clean Solar NG</span>
            </div>
          </Link>

          <div className="w-full lg:flex-1 lg:max-w-xl flex items-center bg-slate-50 border border-slate-300 rounded-sm overflow-hidden">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Itel, Felicity, Deye, Jinko, EcoFlow, lithium..." className="w-full bg-transparent px-4 py-2.5 text-sm focus:outline-none" />
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 rounded-sm border border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-xs font-bold transition">
              24/7 AI Agent
            </button>
            <button onClick={() => setCartOpen(true)} className="px-4 py-2 rounded-sm bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold transition">
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-white via-amber-50/70 to-emerald-50/40 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 rounded-sm bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Verified Nigerian Solar Store • 20+ In-Stock Systems
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-950">
              Uninterrupted <span className="text-amber-500">Solar Power</span> Built for Nigerian Homes &amp; Offices
            </h1>
            <p className="text-slate-600 text-base max-w-xl">
              Shop Grade-A Jinko panels, Felicity &amp; Cworth lithium batteries, Deye/Itel hybrid inverters, and turnkey solar kits. Checkout with Paystack or WhatsApp—or talk to our 24/7 AI engineer.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#catalog" className="px-6 py-3.5 rounded-sm bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm transition">
                Browse 20 Solar Products
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-6 py-3.5 rounded-sm border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white font-bold text-sm transition">
                Call 24/7 AI Sales Agent
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80" alt="Solar panels" className="w-full h-72 object-cover rounded-sm border border-amber-200 shadow-sm" />
          </div>
        </div>
      </section>

      <section id="catalog" className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-extrabold">Solar Catalog ({filtered.length} Items)</h2>
          <div className="flex flex-wrap gap-2">
            {["all", "inverters", "batteries", "panels", "kits", "generators", "lights", "accessories"].map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase border transition ${category === cat ? "bg-amber-400 border-amber-500 text-slate-950" : "bg-white border-slate-300 text-slate-700 hover:border-amber-400"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white border border-slate-200 hover:border-amber-400 rounded-sm p-4 flex flex-col justify-between transition">
              <div>
                <Link href={`/solar/${p.id}`} className="block relative aspect-[4/3] bg-slate-100 rounded-sm overflow-hidden mb-3">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  {p.badge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-emerald-700 text-white text-[10px] font-bold uppercase rounded-sm">
                      {p.badge}
                    </span>
                  )}
                </Link>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">{p.location} • {p.condition}</span>
                <Link href={`/solar/${p.id}`}>
                  <h3 className="text-sm font-extrabold text-slate-950 hover:text-amber-600 mt-1 line-clamp-2">{p.name}</h3>
                </Link>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{p.description}</p>
                <p className="text-lg font-extrabold text-slate-950 mt-3">{formatNaira(p.price)}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link href={`/solar/${p.id}`} className="py-2 text-center border border-slate-300 hover:border-slate-900 text-xs font-bold rounded-sm">
                  Details
                </Link>
                <button onClick={() => addToCart(p)} className="py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold rounded-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CheckoutDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} items={cart} onUpdateQty={updateQty} brandName="SunGrid NG" whatsappNumber="2348007864743" theme="solar" checkoutLabel="Solar Order Checkout" />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="solar" brandName="SunGrid NG" />
    </div>
  );
}
