"use client";

import { useState } from "react";
import Link from "next/link";
import { GENERATOR_PRODUCTS, GeneratorProduct, formatNaira } from "@/lib/catalog";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

export default function GeneratorsPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CheckoutItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const filtered = GENERATOR_PRODUCTS.filter((g) => {
    const matchCat = filter === "all" || g.category === filter;
    const matchQ = !search.trim() || g.name.toLowerCase().includes(search.toLowerCase()) || g.kva.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const addToCart = (g: GeneratorProduct) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === g.id);
      if (ex) return prev.map((i) => (i.id === g.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id: g.id, name: g.name, price: g.price, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="bg-red-700 text-white text-xs py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 font-mono">
          <span>LAGOS • ABUJA • PORT HARCOURT — 42-POINT LOAD TESTED</span>
          <button onClick={() => setAgentOpen(true)} className="underline underline-offset-4 font-bold">
            CALL 24/7 AI POWER ENGINEER
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/generators">
            <span className="font-extrabold text-2xl tracking-tight text-neutral-950">NAIJAPOWER<span className="text-red-600">.NG</span></span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Perkins • CAT • FG Wilson • Firman</span>
          </Link>

          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search 100kVA, 150kVA, Perkins, CAT, Firman..." className="w-full lg:max-w-md px-4 py-2 border border-neutral-300 bg-neutral-50 text-sm rounded-sm focus:outline-none focus:border-red-600" />

          <div className="flex items-center gap-2">
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 border border-red-600 text-red-700 hover:bg-red-50 font-mono text-xs font-bold uppercase rounded-sm">
              24/7 AI Agent
            </button>
            <button onClick={() => setCartOpen(true)} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-sm">
              Checkout ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 bg-red-100 text-red-700 font-mono text-xs font-bold uppercase rounded-sm">
              10kVA to 1000kVA Industrial Yard Stock
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
              Heavy-Duty <span className="text-red-600">Industrial</span> Power. Zero Downtime.
            </h1>
            <p className="text-neutral-600 text-base max-w-xl">
              Genuine UK Perkins, CAT, FG Wilson, and Sumec Firman soundproof diesel generators. Instant Paystack deposit or WhatsApp proforma invoice + 24/7 AI sizing engineer.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#catalog" className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-sm">
                Browse 18 Generators
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-6 py-3.5 border-2 border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white font-mono text-xs font-bold uppercase rounded-sm">
                Call 24/7 AI Agent
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80" alt="Industrial generator" className="w-full h-72 object-cover rounded-sm border border-neutral-300" />
          </div>
        </div>
      </section>

      <section id="catalog" className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-extrabold uppercase">Generator Inventory ({filtered.length})</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Units" },
              { key: "heavy", label: "300kVA – 1000kVA" },
              { key: "mid", label: "60kVA – 250kVA" },
              { key: "compact", label: "10kVA – 30kVA" },
              { key: "welding", label: "Welding Gens" },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setFilter(tab.key)} className={`px-3.5 py-2 border font-mono text-xs font-bold uppercase rounded-sm ${filter === tab.key ? "bg-red-600 border-red-600 text-white" : "bg-white border-neutral-300 text-neutral-700 hover:border-red-600"}`}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((g) => (
            <article key={g.id} className="bg-white border border-neutral-200 hover:border-red-500 rounded-sm p-5 flex flex-col justify-between transition">
              <div>
                <Link href={`/generators/${g.id}`} className="block relative h-48 bg-neutral-100 rounded-sm overflow-hidden mb-4">
                  <img src={g.image} alt={g.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-600 text-white font-mono text-[10px] font-bold uppercase rounded-sm">
                    {g.kva} • {g.condition}
                  </span>
                </Link>
                <span className="font-mono text-[10px] uppercase text-neutral-500">{g.location}</span>
                <Link href={`/generators/${g.id}`}>
                  <h3 className="font-extrabold text-base text-neutral-950 hover:text-red-600 mt-1">{g.name}</h3>
                </Link>
                <p className="text-xs text-neutral-600 mt-2 line-clamp-2">{g.description}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-lg font-extrabold text-red-700">{formatNaira(g.price)}</span>
                  {g.oldPrice && <span className="font-mono text-xs text-neutral-400 line-through">{formatNaira(g.oldPrice)}</span>}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link href={`/generators/${g.id}`} className="py-2.5 text-center border border-neutral-300 hover:border-neutral-950 font-mono text-xs font-bold uppercase rounded-sm">
                  Specs
                </Link>
                <button onClick={() => addToCart(g)} className="py-2.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-sm">
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CheckoutDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} items={cart} onUpdateQty={updateQty} brandName="NaijaPower.NG" whatsappNumber="2348000002470" theme="generators" checkoutLabel="Generator Order Checkout" />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="generators" brandName="NaijaPower.NG" />
    </div>
  );
}
