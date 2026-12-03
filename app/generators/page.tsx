"use client";

import { useState } from "react";
import VoiceAgentModal from "@/components/VoiceAgentModal";

interface Generator {
  id: string;
  name: string;
  category: string;
  condition: string;
  originalPrice: number;
  price: number;
  image: string;
}

interface CartItem extends Generator {
  qty: number;
}

const GENERATORS: Generator[] = [
  { id: "perk-1000-new", name: "1000kVA Brand New Perkins Soundproof Generator", category: "heavy", condition: "BRAND NEW", originalPrice: 90000000, price: 85000000, image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80" },
  { id: "perk-1000-promo", name: "1000kVA Brand New Perkins Soundproof (Fleet Promo)", category: "heavy", condition: "BRAND NEW", originalPrice: 85000000, price: 76500000, image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=600&q=80" },
  { id: "perk-150-new", name: "150kVA Brand New Perkins Soundproof Generator", category: "mid", condition: "BRAND NEW", originalPrice: 20000000, price: 18000000, image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80" },
  { id: "perk-150-used", name: "150kVA Fairly Used Perkins Soundproof Generator", category: "mid", condition: "FAIRLY USED", originalPrice: 15000000, price: 13000000, image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80" },
  { id: "perk-100-new", name: "100kVA Brand New Perkins Soundproof Generator", category: "mid", condition: "BRAND NEW", originalPrice: 15000000, price: 13000000, image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80" },
  { id: "perk-12-new", name: "12kVA Brand New Perkins Soundproof Generator", category: "compact", condition: "BRAND NEW", originalPrice: 5500000, price: 4500000, image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80" },
];

const formatNaira = (amount: number) => "₦" + amount.toLocaleString("en-NG");

export default function GeneratorsPage() {
  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [stateName, setStateName] = useState("Lagos");

  const filtered = filter === "all" ? GENERATORS : GENERATORS.filter((g) => g.category === filter);

  const addToCart = (item: Generator) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const checkoutWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map((i) => `• ${i.qty}x ${i.name} (${formatNaira(i.price * i.qty)})`).join("\n");
    const msg = `Hello NaijaPower Industrial,\nI need an invoice & dispatch for:\n\n${lines}\n\nDelivery State: ${stateName}\nEstimated Total: ${formatNaira(cartTotal)}`;
    window.open(`https://wa.me/2348000002470?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-neutral-900">
      <div className="bg-[#022c22] text-neutral-100 text-xs py-2.5 px-4 sm:px-8 border-b border-[#065f46]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono tracking-wider uppercase text-[11px] text-emerald-200">
            LAGOS • ABUJA • PORT HARCOURT • KANO — NATIONWIDE DISPATCH
          </span>
          <button onClick={() => setAgentOpen(true)} className="font-mono text-xs font-semibold text-amber-400 hover:underline underline-offset-4">
            CALL 24/7 AI ENGINEER NOW
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#fafaf9]/95 backdrop-blur-sm border-b border-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div>
            <span className="font-extrabold text-2xl tracking-tight text-neutral-950">NAIJAPOWER<span className="text-[#065f46]">.NG</span></span>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">Perkins Industrial Systems</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 border border-[#065f46] text-[#064e3b] hover:bg-[#064e3b] hover:text-white font-mono text-xs font-semibold uppercase transition">
              24/7 AI AGENT
            </button>
            <button onClick={() => setCartOpen(true)} className="px-4 py-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-mono text-xs font-semibold uppercase transition">
              QUOTE CART [{cartCount}]
            </button>
          </div>
        </div>
      </header>

      <section className="border-b border-neutral-300 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12">
          <div className="lg:col-span-7 px-4 sm:px-8 py-14 lg:py-20 border-b lg:border-b-0 lg:border-r border-neutral-300">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#065f46] font-semibold mb-4">UK-SPEC PERKINS ENGINES — LAGOS YARD STOCK</p>
            <h1 className="font-extrabold text-5xl sm:text-6xl uppercase tracking-tight leading-[0.95] mb-6">
              INDUSTRIAL POWER.<br /><span className="text-[#065f46]">ZERO DOWNTIME.</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg max-w-xl mb-8">
              Soundproof Perkins diesel generators from 10kVA to 1000kVA. Load-bank tested in Ikeja for Nigerian factories, estates, hospitals, and commercial facilities.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#catalog" className="px-6 py-3.5 border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white font-mono text-xs font-semibold uppercase transition">
                BROWSE INVENTORY
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-6 py-3.5 border border-[#065f46] bg-[#064e3b] text-white hover:bg-[#065f46] font-mono text-xs font-semibold uppercase transition">
                CALL 24/7 AGENT NOW
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative min-h-[300px] bg-neutral-100">
            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=80" alt="Perkins Switchgear" className="w-full h-full object-cover grayscale" />
            <div className="absolute bottom-0 inset-x-0 bg-[#022c22]/90 text-white px-5 py-3 flex justify-between font-mono text-[11px] uppercase">
              <span>42-POINT LOAD TESTED</span>
              <span className="text-amber-400">READY FOR DISPATCH</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-extrabold text-2xl uppercase">Perkins Soundproof Inventory</h2>
          <div className="flex flex-wrap gap-2">
            {["all", "heavy", "mid", "compact"].map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 border font-mono text-xs uppercase transition ${filter === cat ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-300 text-neutral-700"}`}>
                {cat === "all" ? "All Units" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article key={p.id} className="bg-white border border-neutral-300 p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between font-mono text-[10px] uppercase mb-3">
                  <span className="text-red-700 font-bold">SALE • GENERATOR</span>
                  <span className="text-neutral-500">{p.condition}</span>
                </div>
                <div className="h-44 bg-neutral-100 border border-neutral-200 mb-4 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition" />
                </div>
                <h3 className="font-bold text-lg leading-tight mb-4">{p.name}</h3>
                <div className="border-t border-neutral-200 pt-3 mb-5">
                  <p className="font-mono text-xs text-neutral-400 line-through">{formatNaira(p.originalPrice)}</p>
                  <p className="font-mono text-lg font-bold text-[#064e3b]">{formatNaira(p.price)}</p>
                </div>
              </div>
              <button onClick={() => addToCart(p)} className="w-full py-2.5 border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white font-mono text-xs font-semibold uppercase transition">
                ADD TO QUOTE CART
              </button>
            </article>
          ))}
        </div>
      </section>

      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div onClick={() => setCartOpen(false)} className="absolute inset-0 bg-neutral-950/60" />
          <div className="absolute right-0 inset-y-0 w-full max-w-md bg-white border-l border-neutral-300 flex flex-col">
            <div className="p-5 bg-[#022c22] text-white flex justify-between items-center">
              <h3 className="font-bold text-lg uppercase">WhatsApp Quote Cart</h3>
              <button onClick={() => setCartOpen(false)} className="font-mono text-xs">[X]</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="p-3 border border-neutral-300 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-xs">{item.name}</p>
                    <p className="font-mono text-xs text-[#064e3b]">{item.qty}x {formatNaira(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-neutral-300 space-y-3">
              <select value={stateName} onChange={(e) => setStateName(e.target.value)} className="w-full border border-neutral-300 px-3 py-2 text-sm">
                <option value="Lagos">Lagos State</option>
                <option value="Abuja (FCT)">Abuja FCT</option>
                <option value="Port Harcourt">Port Harcourt</option>
                <option value="Kano">Kano</option>
              </select>
              <div className="flex justify-between font-mono text-sm font-bold">
                <span>TOTAL:</span>
                <span>{formatNaira(cartTotal)}</span>
              </div>
              <button onClick={checkoutWhatsApp} className="w-full py-3.5 bg-[#064e3b] text-white font-mono text-xs font-semibold uppercase">
                PROCEED TO WHATSAPP CHECKOUT
              </button>
            </div>
          </div>
        </div>
      )}

      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="generators" brandName="NaijaPower.NG" />
    </div>
  );
}
