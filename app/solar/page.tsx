"use client";

import { useState } from "react";
import VoiceAgentModal from "@/components/VoiceAgentModal";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  rating: string;
  img: string;
}

interface CartItem extends Product {
  qty: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Jinko 550W Monocrystalline Panel", category: "panels", price: 165000, oldPrice: 185000, badge: "-11%", rating: "4.9 (24)", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Growatt 5kW Hybrid Inverter", category: "inverters", price: 950000, oldPrice: null, badge: "New", rating: "4.8 (18)", img: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Felicity Lithium Battery 48V 100Ah", category: "batteries", price: 1450000, oldPrice: 1580000, badge: "-8%", rating: "4.9 (32)", img: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Solar DC Cable 6mm² (100m)", category: "accessories", price: 45000, oldPrice: null, badge: null, rating: "4.7 (11)", img: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=600&q=80" },
  { id: 5, name: "5kW Complete Home Solar Kit", category: "kits", price: 3200000, oldPrice: 3450000, badge: "Best Seller", rating: "5.0 (16)", img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80" },
];

const formatNaira = (amount: number) => "₦" + amount.toLocaleString("en-NG");

export default function SolarPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [deliveryCity, setDeliveryCity] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchQ = !search.trim() || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const checkoutWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map((i) => `• ${i.qty}x ${i.name} (${formatNaira(i.price * i.qty)})`).join("\n");
    const msg = `Hello SunGrid NG,\nI would like to order:\n${lines}\n\nTotal: ${formatNaira(cartTotal)}\nDelivery Location: ${deliveryCity || "Nigeria"}`;
    window.open(`https://wa.me/2348007864743?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <div className="bg-emerald-800 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">Free Delivery in Lagos &amp; Abuja on Orders Over ₦500,000 • Nationwide Dispatch</span>
          <button onClick={() => setAgentOpen(true)} className="hover:text-amber-300 font-semibold underline underline-offset-4">
            Call 24/7 Agent Now
          </button>
        </div>
      </div>

      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-sm border-2 border-emerald-700 flex items-center justify-center text-emerald-700 font-extrabold text-sm">SG</div>
            <div>
              <span className="text-xl font-extrabold tracking-tight">Sun<span className="text-emerald-700">Grid</span></span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-amber-600 -mt-1">Nigeria</span>
            </div>
          </div>

          <div className="w-full lg:flex-1 lg:max-w-xl flex items-center bg-slate-50 border border-slate-300 rounded-sm overflow-hidden">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="hidden sm:block bg-transparent text-xs font-medium text-slate-700 px-3 py-2.5 border-r border-slate-200 focus:outline-none">
              <option value="all">All Categories</option>
              <option value="panels">Solar Panels</option>
              <option value="inverters">Inverters</option>
              <option value="batteries">Batteries</option>
              <option value="accessories">Accessories</option>
              <option value="kits">Solar Kits</option>
            </select>
            <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search Jinko panels, Growatt inverters, lithium batteries..." className="w-full bg-transparent px-3.5 py-2.5 text-sm focus:outline-none" />
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 rounded-sm border border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold transition">
              24/7 AI Agent
            </button>
            <button onClick={() => setCartOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-sm border border-slate-900 text-slate-900 hover:bg-slate-100 text-xs font-semibold transition">
              <span>Cart</span>
              <span className="border border-amber-500 text-amber-700 font-bold text-[11px] px-1.5 py-0.5 rounded-sm">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="relative text-white overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-emerald-950/80 to-slate-900/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block px-3 py-1 rounded-sm border border-amber-400/60 text-amber-400 text-xs font-semibold uppercase tracking-wider">Sustainable Energy for Nigeria</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Power Your Home With <span className="text-amber-400">Clean, Uninterrupted</span> Solar Energy
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-xl">
              Say goodbye to fuel scarcity and NEPA blackouts. Tier-1 solar panels, hybrid inverters, and lithium batteries engineered for Nigerian homes and businesses.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#featured" className="px-8 py-4 rounded-sm border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-950 font-bold text-sm transition">
                Shop Solar Systems
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-8 py-4 rounded-sm border border-white/40 text-white hover:bg-white/10 font-semibold text-sm transition">
                Call 24/7 Agent Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Featured Solar Products</h2>
            <p className="text-sm text-slate-500 mt-1">Add items to your cart and checkout directly via WhatsApp</p>
          </div>
          <button onClick={() => { setCategory("all"); setSearch(""); }} className="px-3.5 py-1.5 rounded-sm text-xs font-semibold border border-slate-300 hover:border-slate-900 transition">
            Show All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-sm border border-slate-200 p-4 flex flex-col justify-between relative">
              {p.badge && (
                <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-sm text-[11px] font-bold border border-emerald-700 bg-white text-emerald-700">
                  {p.badge}
                </span>
              )}
              <div>
                <div className="aspect-square rounded-sm overflow-hidden bg-slate-100 mb-3">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-sm font-bold min-h-[40px]">{p.name}</h3>
                <p className="text-xs text-amber-500 font-semibold mt-1">★★★★★ <span className="text-slate-400 font-normal">{p.rating}</span></p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-base font-extrabold">{formatNaira(p.price)}</span>
                  {p.oldPrice && <span className="text-xs text-slate-400 line-through">{formatNaira(p.oldPrice)}</span>}
                </div>
              </div>
              <button onClick={() => addToCart(p)} className="mt-4 w-full py-2.5 rounded-sm border border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white text-xs font-bold transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2">
        <button onClick={() => setAgentOpen(true)} className="px-4 py-2.5 rounded-sm bg-white hover:bg-slate-50 text-slate-900 text-xs font-bold shadow-lg border border-slate-900 transition">
          Call 24/7 Agent
        </button>
        <button onClick={() => setCartOpen(true)} className="px-4 py-2.5 rounded-sm bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold shadow-lg border border-emerald-700 transition">
          WhatsApp Checkout ({cartCount})
        </button>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div onClick={() => setCartOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Your Solar Cart</h3>
              <button onClick={() => setCartOpen(false)} className="px-2.5 py-1 rounded-sm border border-slate-300 text-xs font-bold">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <p className="text-center py-12 text-slate-400 text-sm">Your solar cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-sm border border-slate-200">
                    <div className="flex-1">
                      <h4 className="text-xs font-bold">{item.name}</h4>
                      <p className="text-xs font-semibold text-emerald-700 mt-0.5">{formatNaira(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 border text-xs font-bold">-</button>
                      <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 border text-xs font-bold">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <input value={deliveryCity} onChange={(e) => setDeliveryCity(e.target.value)} type="text" placeholder="Delivery City (e.g., Lekki, Lagos)" className="w-full px-3 py-2 rounded-sm border border-slate-300 text-xs" />
              <div className="flex items-center justify-between text-sm font-bold">
                <span>Total Estimate</span>
                <span className="text-lg text-emerald-700">{formatNaira(cartTotal)}</span>
              </div>
              <button onClick={checkoutWhatsApp} className="w-full py-3.5 rounded-sm bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition">
                Checkout via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="solar" brandName="SunGrid NG" />
    </div>
  );
}
