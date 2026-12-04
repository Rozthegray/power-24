"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SOLAR_PRODUCTS, SolarProduct, formatNaira } from "@/lib/catalog";
import TursanHeroSlider, { HeroSlideItem } from "@/components/TursanHeroSlider";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

const SOLAR_SLIDES: HeroSlideItem[] = [
  {
    id: "solar-overview",
    tag: "SUNGRID SOLAR ECOSYSTEM • WHITE & YELLOW EDITION",
    headline: "Pure solar power.",
    highlight: "Zero fuel stress.",
    subtitle:
      "Hybrid inverters, LiFePO4 lithium batteries, and Grade-A solar panels sized for Nigerian homes, offices, and studios.",
    telemetry: "51.2V LiFePO4 • Pure Sine Wave • Paystack & WhatsApp Ready",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Chemistry", value: "LiFePO4 & Mono" },
      { label: "Dispatch", value: "Lagos & Abuja" },
    ],
  },
  {
    id: "solar-kits",
    tag: "TURNKEY HOME & OFFICE KITS",
    headline: "Instant backup.",
    highlight: "Built for NEPA.",
    subtitle:
      "Seamless switchover when grid power drops. Run inverter ACs, freezers, routers, and work gear cleanly all day and night.",
    telemetry: "1.2kW to 50kW • Fast MPPT Solar Charging",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Switchover", value: "<10ms UPS Mode" },
      { label: "Checkout", value: "Paystack / WA" },
    ],
  },
  {
    id: "solar-ai",
    tag: "24/7 AI SOLAR SALES ENGINEER",
    headline: "Sized to your load.",
    highlight: "Ready in minutes.",
    subtitle:
      "Use the Power-24 calculator below or talk live to our 24/7 AI Solar Engineer to pick the exact inverter, battery, and panel setup.",
    telemetry: "24/7 Voice & Chat Sizing • Instant Order Guidance",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1400&q=80",
    specs: [
      { label: "Catalog", value: `${SOLAR_PRODUCTS.length} Real Items` },
      { label: "Support", value: "24/7 Live AI" },
    ],
  },
];

const APPLIANCE_PRESETS = [
  { id: "ac", label: "Inverter AC (1.5HP)", watts: 1100, defaultQty: 1 },
  { id: "freezer", label: "Deep Freezer / Fridge", watts: 220, defaultQty: 1 },
  { id: "tv", label: "Smart TV & Decoder", watts: 150, defaultQty: 1 },
  { id: "fans", label: "Standing / Ceiling Fans", watts: 75, defaultQty: 3 },
  { id: "laptops", label: "Workstations / Wi-Fi / Lights", watts: 200, defaultQty: 1 },
];

export default function SolarPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CheckoutItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const [counts, setCounts] = useState<Record<string, number>>({
    ac: 1,
    freezer: 1,
    tv: 1,
    fans: 3,
    laptops: 1,
  });
  const [backupHours, setBackupHours] = useState(8);
  const [quoteStatus, setQuoteStatus] = useState<string | null>(null);

  const totalWatts = useMemo(
    () =>
      APPLIANCE_PRESETS.reduce(
        (sum, item) => sum + item.watts * (counts[item.id] || 0),
        0
      ),
    [counts]
  );

  const dailyKwh = useMemo(
    () => Number(((totalWatts * backupHours) / 1000).toFixed(1)),
    [totalWatts, backupHours]
  );

  const recommendedProduct = useMemo(() => {
    if (totalWatts >= 4500 || dailyKwh >= 15) {
      return (
        SOLAR_PRODUCTS.find((p) => p.id === "11kva-15kwh-complete") ||
        SOLAR_PRODUCTS[0]
      );
    }
    if (totalWatts >= 2500 || dailyKwh >= 8) {
      return (
        SOLAR_PRODUCTS.find((p) => p.id === "felicity-10kva-10kwh-kit") ||
        SOLAR_PRODUCTS[0]
      );
    }
    if (totalWatts >= 1200 || dailyKwh >= 4) {
      return (
        SOLAR_PRODUCTS.find((p) => p.id === "haisic-8kwh-aio") ||
        SOLAR_PRODUCTS[0]
      );
    }
    return (
      SOLAR_PRODUCTS.find((p) => p.id === "must-3kw-solar-gen") ||
      SOLAR_PRODUCTS[0]
    );
  }, [totalWatts, dailyKwh]);

  const filtered = SOLAR_PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchQ =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const addToCart = (p: SolarProduct) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) {
        return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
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

  const handleSaveQuote = async () => {
    setQuoteStatus("Saving load recommendation...");
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalWatts,
          dailyKwh,
          backupHours,
          recommendedId: recommendedProduct.id,
          recommendedName: recommendedProduct.name,
        }),
      });
    } catch {
      // Keep recommendation visible
    }
    setQuoteStatus(
      `Recommended: ${recommendedProduct.name} (${formatNaira(recommendedProduct.price)})`
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <div className="bg-amber-400 text-neutral-950 text-xs py-2 px-4 font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Free Lagos &amp; Abuja Delivery Over ₦500,000 • Paystack &amp; WhatsApp Checkout
          </span>
          <button
            onClick={() => setAgentOpen(true)}
            className="underline underline-offset-4 font-bold"
          >
            Call 24/7 AI Solar Engineer
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/solar" className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-amber-400 ring-2 ring-amber-200" />
            <span className="text-xl font-extrabold tracking-tight">
              SUN<span className="text-amber-500">GRID</span>
            </span>
          </Link>

          <div className="w-full lg:flex-1 lg:max-w-md flex items-center bg-amber-50/50 border border-amber-200 rounded-full px-4 py-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Itel, Felicity, Deye, Jinko, lithium..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAgentOpen(true)}
              className="px-4 py-2 rounded-full border border-amber-500 text-amber-950 hover:bg-amber-50 text-xs font-bold transition"
            >
              24/7 AI Agent
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-950 text-xs font-extrabold transition"
            >
              Bag ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <TursanHeroSlider
        slides={SOLAR_SLIDES}
        theme="solar"
        primaryLabel="Shop Solar Storefront"
        onPrimaryAction={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
        onAgentAction={() => setAgentOpen(true)}
      />

      <section id="catalog" className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-600">
              Solar Storefront
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Categories &amp; Products ({filtered.length})
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Products" },
              { key: "kits", label: "Solar Kits" },
              { key: "inverters", label: "Inverters" },
              { key: "batteries", label: "Lithium Batteries" },
              { key: "panels", label: "Solar Panels" },
              { key: "generators", label: "Power Stations" },
              { key: "lights", label: "Solar Lights" },
              { key: "accessories", label: "Controllers" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setCategory(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  category === tab.key
                    ? "bg-amber-400 text-neutral-950"
                    : "bg-amber-50/70 text-neutral-700 hover:bg-amber-100 border border-amber-200/70"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-neutral-200 hover:border-amber-400 rounded-2xl p-4 flex flex-col justify-between transition shadow-2xs"
            >
              <div>
                <Link
                  href={`/solar/${p.id}`}
                  className="block relative aspect-[4/3] bg-amber-50/40 rounded-xl overflow-hidden mb-3"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                  {p.badge && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-neutral-950 text-[10px] font-extrabold">
                      {p.badge}
                    </span>
                  )}
                </Link>
                <span className="text-[11px] font-semibold text-amber-700">
                  {p.location} • {p.condition}
                </span>
                <Link href={`/solar/${p.id}`}>
                  <h3 className="text-sm font-bold text-neutral-950 hover:text-amber-600 mt-1 line-clamp-2">
                    {p.name}
                  </h3>
                </Link>
                <p className="text-xs text-neutral-500 mt-1.5 line-clamp-2">
                  {p.description}
                </p>
                <p className="text-lg font-extrabold text-neutral-950 mt-3">
                  {formatNaira(p.price)}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={`/solar/${p.id}`}
                  className="py-2 text-center rounded-full border border-neutral-300 hover:border-neutral-950 text-xs font-semibold"
                >
                  Details
                </Link>
                <button
                  onClick={() => addToCart(p)}
                  className="py-2 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-950 text-xs font-bold"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="calculator" className="bg-amber-50/40 border-t border-amber-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 space-y-5">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-600">
                Power-24 Load Calculator
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight mt-1">
                Calculate Your Load &amp; Get a Product Recommendation
              </h2>
            </div>

            <div className="divide-y divide-neutral-100">
              {APPLIANCE_PRESETS.map((item) => {
                const qty = counts[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-neutral-500">
                        ~{item.watts}W each • Subtotal: {item.watts * qty}W
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCounts((prev) => ({
                            ...prev,
                            [item.id]: Math.max(0, (prev[item.id] || 0) - 1),
                          }))
                        }
                        className="w-8 h-8 rounded-full border border-neutral-300 text-sm font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setCounts((prev) => ({
                            ...prev,
                            [item.id]: (prev[item.id] || 0) + 1,
                          }))
                        }
                        className="w-8 h-8 rounded-full border border-neutral-300 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-neutral-700">
                <span>Desired Backup Runtime</span>
                <span>{backupHours} hours/day</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                value={backupHours}
                onChange={(e) => setBackupHours(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-amber-300 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between bg-amber-100/70 border border-amber-200 rounded-xl p-4">
              <div>
                <p className="text-xs text-neutral-600">Peak Load</p>
                <p className="text-xl font-extrabold text-neutral-950">{totalWatts}W</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-neutral-600">Daily Energy Need</p>
                <p className="text-xl font-extrabold text-amber-700">{dailyKwh} kWh</p>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700">
                Recommended System
              </span>
              <img
                src={recommendedProduct.image}
                alt={recommendedProduct.name}
                className="w-full h-44 object-cover rounded-xl border border-neutral-100 mt-2 mb-3"
              />
              <h3 className="text-base font-bold text-neutral-950">
                {recommendedProduct.name}
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                {recommendedProduct.description}
              </p>
              <p className="text-2xl font-extrabold text-neutral-950 mt-3">
                {formatNaira(recommendedProduct.price)}
              </p>
            </div>

            {quoteStatus && (
              <p className="text-xs font-semibold text-amber-950 bg-amber-100 border border-amber-300 rounded-lg p-2.5">
                {quoteStatus}
              </p>
            )}

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  handleSaveQuote();
                  addToCart(recommendedProduct);
                }}
                className="w-full py-3 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-950 font-extrabold text-xs uppercase tracking-wider"
              >
                Add Recommended System to Bag
              </button>
              <button
                type="button"
                onClick={handleSaveQuote}
                className="w-full py-2.5 rounded-full border border-amber-500 text-amber-950 hover:bg-amber-50 font-bold text-xs uppercase tracking-wider"
              >
                Save Quote Recommendation
              </button>
            </div>
          </div>
        </div>
      </section>

      <CheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        brandName="SunGrid NG"
        whatsappNumber="2348007864743"
        theme="solar"
        checkoutLabel="Solar Order Checkout"
      />
      <VoiceAgentModal
        isOpen={agentOpen}
        onClose={() => setAgentOpen(false)}
        niche="solar"
        brandName="SunGrid NG"
      />
    </div>
  );
}
