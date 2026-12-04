"use client";

import { useState } from "react";
import Link from "next/link";
import { GENERATOR_PRODUCTS, GeneratorProduct, formatNaira } from "@/lib/catalog";
import TursanHeroSlider, { HeroSlideItem } from "@/components/TursanHeroSlider";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

const GEN_SLIDES: HeroSlideItem[] = [
  {
    id: "overview",
    layout: "overview",
    tag: "NAIJAPOWER INDUSTRIAL ECOSYSTEM",
    headline: "Industrial Power.",
    highlight: "Zero Downtime.",
    subtitle:
      "Soundproof Perkins, CAT, FG Wilson, and Firman generators with pure copper alternators built for Nigerian factories, estates, and offices.",
    telemetry: "10kVA–1000kVA • 42-Point Load Tested • Lagos & Abuja Stock",
    glow: "radial-gradient(circle at 72% 45%, rgba(220, 38, 38, 0.13) 0%, rgba(239, 68, 68, 0.04) 40%, rgba(255, 255, 255, 0) 70%)",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1) translateY(0px)",
    refs: [
      {
        code: "REF-01",
        label: "Perkins & CAT",
        title: "Heavy-Duty Diesel & Gas Engines",
        desc: "Tested under load for continuous prime and standby output across high-demand commercial sites.",
        metrics: [
          { k: "Range", v: "6.9kVA–1000kVA" },
          { k: "Checkout", v: "Paystack / WhatsApp" },
        ],
      },
      {
        code: "REF-02",
        label: "Silent Canopy",
        title: "Acoustic Weatherproof Enclosures",
        desc: "Reduces operating noise and protects internal switchgear against rain and dust.",
        metrics: [
          { k: "Testing", v: "42-Point Load Bank" },
          { k: "Dispatch", v: "Nationwide" },
        ],
      },
    ],
  },
  {
    id: "heavy",
    layout: "capacity",
    tag: "42-Point Load Tested",
    statValue: "1000kVA",
    headline: "Prime Output.",
    highlight: "Continuous Industrial Load.",
    subtitle: "100% Pure Copper Alternator • ATS Changeover Ready",
    telemetry: "3-Phase Industrial • Voltage Stability • Rapid Dispatch",
    glow: "radial-gradient(circle at 68% 45%, rgba(220, 38, 38, 0.12) 0%, rgba(29, 29, 31, 0.03) 42%, rgba(255, 255, 255, 0) 72%)",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1.03) translateX(-6px)",
    refs: [
      {
        code: "REF-03",
        label: "Copper Coil",
        title: "100% Pure Copper Winding",
        desc: "Built for lower heat buildup, stable voltage under heavy motor starts, and long service life.",
        metrics: [
          { k: "Winding", v: "100% Copper" },
          { k: "Options", v: "Brand New & Used" },
        ],
      },
    ],
  },
  {
    id: "specs",
    layout: "callout",
    tag: "Yard Inspection & Add-Ons",
    headline: "Built for Load.",
    highlight: "Ready to Deploy.",
    subtitle: "ATS panels, cabling & commissioning",
    telemetry: "Lagos Yard Stock • Proforma Invoice & AI Sizing",
    glow: "radial-gradient(circle at 72% 52%, rgba(220, 38, 38, 0.15) 0%, rgba(239, 68, 68, 0.04) 40%, rgba(255, 255, 255, 0) 70%)",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1.02) translateY(-4px)",
    gridSpecs: [
      { label: "Capacities", value: "6.9–1000kVA" },
      { label: "Load Check", value: "42-Point", accent: true },
      { label: "Winding", value: "100% Copper" },
      { label: "Add-Ons", value: "ATS & Cables" },
    ],
    refs: [
      {
        code: "REF-04",
        label: "ATS & Add-Ons",
        title: "Changeover & Site Commissioning",
        desc: "Select automatic transfer switch panels, armoured cable kits, and maintenance add-ons on any unit.",
        metrics: [
          { k: "Transfer", v: "Auto Changeover" },
          { k: "Support", v: "24/7 AI Engineer" },
        ],
      },
    ],
  },
  {
    id: "fleet",
    layout: "metrics",
    tag: "Commercial & Facility Fleet",
    headline: "Power",
    highlight: "Every Shift.",
    subtitle: "Estates, hospitals, factories & offices",
    telemetry: "Live Catalog • Instant Quote Bag • 24/7 AI Sizing",
    glow: "radial-gradient(circle at 65% 38%, rgba(220, 38, 38, 0.13) 0%, rgba(255, 255, 255, 0.4) 42%, rgba(255, 255, 255, 0) 72%)",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(0.99) translateY(3px)",
    gridSpecs: [
      { label: "Units", value: `${GENERATOR_PRODUCTS.length} Ready` },
      { label: "Cities", value: "NG Wide" },
      { label: "AI Desk", value: "24/7 Live", accent: true },
    ],
    refs: [
      {
        code: "REF-05",
        label: "AI kVA Sizing",
        title: "Speak With Our 24/7 Power Agent",
        desc: "Share your facility load and state to get a recommended generator and checkout link.",
        metrics: [
          { k: "Voice Agent", v: "24/7 Available" },
          { k: "Payment", v: "Paystack / WA" },
        ],
      },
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
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <header className="sticky top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-3">
          <Link href="/generators" className="flex items-center gap-2.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
            <span className="font-semibold tracking-tight text-sm sm:text-base">
              NAIJAPOWER
            </span>
            <span className="hidden sm:inline-block text-[11px] text-[#6E6E73] font-mono px-2 py-0.5 rounded-full border border-black/10 bg-black/[0.03]">
              GENERATORS NG
            </span>
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-sm bg-black/[0.04] rounded-full px-3.5 py-1.5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 100kVA, 150kVA, Perkins, CAT..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAgentOpen(true)}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-red-600/40 bg-red-600/10 text-red-700 hover:bg-red-600/15 transition"
            >
              24/7 AI Agent
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="text-xs font-medium px-4 py-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
            >
              Quote Bag ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <TursanHeroSlider
        slides={GEN_SLIDES}
        theme="generators"
        primaryLabel="Browse Generators"
        onPrimaryAction={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
        onAgentAction={() => setAgentOpen(true)}
      />

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-red-600 font-semibold">
              Industrial Storefront
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
              Shop by Capacity ({filtered.length})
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  filter === tab.key
                    ? "bg-red-600 text-white font-semibold shadow-2xs"
                    : "bg-white/80 text-[#6E6E73] hover:text-[#1D1D1F] border border-black/10"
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
              className="bg-white/85 backdrop-blur-md border border-black/10 hover:border-red-500 rounded-3xl p-5 flex flex-col justify-between transition shadow-2xs"
            >
              <div>
                <Link
                  href={`/generators/${g.id}`}
                  className="block relative h-48 bg-[#F5F5F7] rounded-2xl overflow-hidden mb-4"
                >
                  <img
                    src={g.image}
                    alt={g.name}
                    style={{ mixBlendMode: "multiply" }}
                    className="w-full h-full object-contain p-2"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold">
                    {g.kva} • {g.condition}
                  </span>
                </Link>
                <span className="text-[11px] font-mono text-red-700">
                  {g.location}
                </span>
                <Link href={`/generators/${g.id}`}>
                  <h3 className="font-bold text-base text-[#1D1D1F] hover:text-red-600 mt-1">
                    {g.name}
                  </h3>
                </Link>
                <p className="text-xs text-[#6E6E73] mt-1.5 line-clamp-2">
                  {g.description}
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#1D1D1F]">
                    {formatNaira(g.price)}
                  </span>
                  {g.oldPrice && (
                    <span className="text-xs text-[#6E6E73] line-through">
                      {formatNaira(g.oldPrice)}
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={`/generators/${g.id}`}
                  className="py-2 text-center rounded-full border border-black/15 hover:bg-black/5 text-xs font-medium"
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
