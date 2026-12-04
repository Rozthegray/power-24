"use client";

import { useState } from "react";
import Link from "next/link";
import { GENERATOR_PRODUCTS, GeneratorProduct, formatNaira } from "@/lib/catalog";
import TursanHeroSlider, { HeroSlideItem } from "@/components/TursanHeroSlider";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

const GEN_SLIDES: HeroSlideItem[] = [
  {
    id: "gen-overview",
    tag: "NAIJAPOWER INDUSTRIAL • WHITE & RED EDITION",
    headline: "Industrial power.",
    highlight: "Zero downtime.",
    subtitle:
      "Soundproof Perkins, CAT, FG Wilson, and Firman generators—42-point load tested for Nigerian factories, estates, hospitals, and offices.",
    telemetry: "10kVA to 1000kVA • 100% Pure Copper • Lagos & Abuja Stock",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Testing", value: "42-Point Load" },
      { label: "Alternator", value: "100% Copper" },
    ],
  },
  {
    id: "gen-heavy",
    tag: "HEAVY SOUNDPROOF CANOPY SERIES",
    headline: "Silent canopy.",
    highlight: "Heavy output.",
    subtitle:
      "Acoustic weatherproof enclosures engineered for low noise, steady voltage under heavy loads, and rapid nationwide dispatch.",
    telemetry: "Prime & Standby Rated • ATS Changeover Ready",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Dispatch", value: "24–48h Major Cities" },
      { label: "Checkout", value: "Paystack / WA" },
    ],
  },
  {
    id: "gen-ai",
    tag: "24/7 AI INDUSTRIAL POWER ENGINEER",
    headline: "Exact kVA sizing.",
    highlight: "Instant invoice.",
    subtitle:
      "Tell our 24/7 AI Power Engineer your load and delivery state—get the right generator, add-ons, and proforma invoice flow.",
    telemetry: "24/7 Voice Sizing • Yard Inspection & Delivery",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Inventory", value: `${GENERATOR_PRODUCTS.length} Real Units` },
      { label: "Support", value: "24/7 Live AI" },
    ],
  },
];

export default function GeneratorsPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CheckoutItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const filtered = GENERATOR_PRODUCTS.filter((g) => {
    const matchCat = filter === "all" || g.category === filter;
    const matchQ =
      !search.trim() ||
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.kva.toLowerCase().includes(search.toLowerCase()) ||
      g.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const addToCart = (g: GeneratorProduct) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === g.id);
      if (ex) {
        return prev.map((i) => (i.id === g.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: g.id, name: g.name, price: g.price, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <div className="bg-red-600 text-white text-xs py-2 px-4 font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Lagos • Abuja • Port Harcourt • Kano — 42-Point Load Tested &amp; Ready
          </span>
          <button
            onClick={() => setAgentOpen(true)}
            className="underline underline-offset-4 font-bold"
          >
            Call 24/7 AI Power Engineer
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/generators" className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-red-600 ring-2 ring-red-200" />
            <span className="text-xl font-extrabold tracking-tight">
              NAIJA<span className="text-red-600">POWER</span>.NG
            </span>
          </Link>

          <div className="w-full lg:flex-1 lg:max-w-md flex items-center bg-red-50/50 border border-red-200 rounded-full px-4 py-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 100kVA, 150kVA, Perkins, CAT, Firman..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAgentOpen(true)}
              className="px-4 py-2 rounded-full border border-red-600 text-red-700 hover:bg-red-50 text-xs font-bold transition"
            >
              24/7 AI Agent
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition"
            >
              Quote Bag ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <TursanHeroSlider
        slides={GEN_SLIDES}
        theme="generators"
        primaryLabel="Shop Generator Storefront"
        onPrimaryAction={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
        onAgentAction={() => setAgentOpen(true)}
      />

      <section id="catalog" className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-red-600">
              Industrial Storefront
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Categories &amp; Generators ({filtered.length})
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Units" },
              { key: "heavy", label: "300kVA – 1000kVA" },
              { key: "mid", label: "60kVA – 250kVA" },
              { key: "compact", label: "10kVA – 30kVA" },
              { key: "welding", label: "Welding Gens" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  filter === tab.key
                    ? "bg-red-600 text-white"
                    : "bg-red-50/70 text-neutral-700 hover:bg-red-100 border border-red-200/70"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((g) => (
            <article
              key={g.id}
              className="bg-white border border-neutral-200 hover:border-red-500 rounded-2xl p-5 flex flex-col justify-between transition shadow-2xs"
            >
              <div>
                <Link
                  href={`/generators/${g.id}`}
                  className="block relative h-48 bg-red-50/40 rounded-xl overflow-hidden mb-4"
                >
                  <img
                    src={g.image}
                    alt={g.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold">
                    {g.kva} • {g.condition}
                  </span>
                </Link>
                <span className="text-[11px] font-semibold text-red-700">
                  {g.location}
                </span>
                <Link href={`/generators/${g.id}`}>
                  <h3 className="font-bold text-base text-neutral-950 hover:text-red-600 mt-1">
                    {g.name}
                  </h3>
                </Link>
                <p className="text-xs text-neutral-500 mt-1.5 line-clamp-2">
                  {g.description}
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-neutral-950">
                    {formatNaira(g.price)}
                  </span>
                  {g.oldPrice && (
                    <span className="text-xs text-neutral-400 line-through">
                      {formatNaira(g.oldPrice)}
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={`/generators/${g.id}`}
                  className="py-2 text-center rounded-full border border-neutral-300 hover:border-neutral-950 text-xs font-semibold"
                >
                  Specs &amp; Add-Ons
                </Link>
                <button
                  onClick={() => addToCart(g)}
                  className="py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        brandName="NaijaPower.NG"
        whatsappNumber="2348000002470"
        theme="generators"
        checkoutLabel="Generator Order Checkout"
      />
      <VoiceAgentModal
        isOpen={agentOpen}
        onClose={() => setAgentOpen(false)}
        niche="generators"
        brandName="NaijaPower.NG"
      />
    </div>
  );
}
