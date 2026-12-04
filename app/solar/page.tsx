"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SOLAR_PRODUCTS, SolarProduct, formatNaira } from "@/lib/catalog";
import TursanHeroSlider, { HeroSlideItem } from "@/components/TursanHeroSlider";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

const SOLAR_SLIDES: HeroSlideItem[] = [
  {
    id: "overview",
    layout: "overview",
    tag: "SUNGRID SOLAR ECOSYSTEM",
    headline: "Pure Power.",
    highlight: "Zero Compromise.",
    subtitle:
      "Hybrid inverters, 51.2V LiFePO4 lithium batteries, and monocrystalline solar panels engineered for Nigerian homes and studios.",
    telemetry: "51.2V DC • Pure Sine Wave • Paystack & WhatsApp Ready",
    glow: "radial-gradient(circle at 72% 45%, rgba(245, 158, 11, 0.14) 0%, rgba(250, 204, 21, 0.04) 40%, rgba(255, 255, 255, 0) 70%)",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1) translateY(0px)",
    refs: [
      {
        code: "REF-01",
        label: "51.2V LiFePO4",
        title: "Smart Lithium Storage Core",
        desc: "Deep-cycle lithium iron phosphate storage built for daily charging and long backup hours.",
        metrics: [
          { k: "Cycle Life", v: "6,000+ Cycles" },
          { k: "Checkout", v: "Paystack / WhatsApp" },
        ],
      },
      {
        code: "REF-02",
        label: "Hybrid Inverter",
        title: "Seamless Grid & Solar Switchover",
        desc: "Fast automatic transfer between solar, battery, and utility power for sensitive home and office gear.",
        metrics: [
          { k: "Waveform", v: "Pure Sine Wave" },
          { k: "Dispatch", v: "Lagos & Abuja" },
        ],
      },
    ],
  },
  {
    id: "inverter",
    layout: "capacity",
    tag: "98.2% Peak Efficiency",
    statValue: "6kW–50kW",
    headline: "Pure Sine Wave.",
    highlight: "Uninterrupted Intelligence.",
    subtitle: "<10ms UPS Switchover • Fast MPPT Solar Harvest",
    telemetry: "230V AC Output • <10ms Transfer • MPPT Tracking",
    glow: "radial-gradient(circle at 68% 45%, rgba(245, 158, 11, 0.12) 0%, rgba(29, 29, 31, 0.03) 42%, rgba(255, 255, 255, 0) 72%)",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1.03) translateX(-6px)",
    refs: [
      {
        code: "REF-03",
        label: "MPPT Controller",
        title: "High-Speed Solar Tracking",
        desc: "Tracks panel output across changing sunlight conditions to maximize daily battery charging.",
        metrics: [
          { k: "Charging", v: "High-Speed MPPT" },
          { k: "Compatibility", v: "Lithium & Tubular" },
        ],
      },
    ],
  },
  {
    id: "battery",
    layout: "callout",
    tag: "51.2V LiFePO4 Storage",
    headline: "Built to Outlast.",
    highlight: "Engineered for Safety.",
    subtitle: "Lithium iron phosphate battery banks",
    telemetry: "Active BMS • Thermal Protection • Deep-Cycle Ready",
    glow: "radial-gradient(circle at 72% 52%, rgba(234, 179, 8, 0.16) 0%, rgba(245, 158, 11, 0.04) 40%, rgba(255, 255, 255, 0) 70%)",
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(1.02) translateY(-4px)",
    gridSpecs: [
      { label: "Banks", value: "5kWh–60kWh" },
      { label: "Lifespan", value: "6,000+", accent: true },
      { label: "Safety", value: "Smart BMS" },
      { label: "Options", value: "12V / 24V / 48V" },
    ],
    refs: [
      {
        code: "REF-04",
        label: "Active BMS",
        title: "Multi-Layer Battery Protection",
        desc: "Monitors voltage, current, and temperature to protect cells during heavy daily cycling.",
        metrics: [
          { k: "Protection", v: "Over/Under Voltage" },
          { k: "Expansion", v: "Parallel Capable" },
        ],
      },
    ],
  },
  {
    id: "panels",
    layout: "metrics",
    tag: "Tier-1 Monocrystalline Array",
    headline: "Harvest",
    highlight: "Every Photon.",
    subtitle: "High-output panels & complete solar kits",
    telemetry: "Mono & Bifacial Panels • All-in-One Kits • 24/7 AI Sizing",
    glow: "radial-gradient(circle at 65% 38%, rgba(245, 158, 11, 0.13) 0%, rgba(255, 255, 255, 0.4) 42%, rgba(255, 255, 255, 0) 72%)",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80",
    imgTransform: "scale(0.99) translateY(3px)",
    gridSpecs: [
      { label: "Panels", value: "100W–750W" },
      { label: "Catalog", value: `${SOLAR_PRODUCTS.length} Items` },
      { label: "AI Desk", value: "24/7 Live", accent: true },
    ],
    refs: [
      {
        code: "REF-05",
        label: "Power-24 Sizing",
        title: "Match Load to Kit",
        desc: "Calculate appliance wattage and daily backup hours below to add the exact recommended system.",
        metrics: [
          { k: "Calculator", v: "Watts & kWh" },
          { k: "AI Agent", v: "Order Guidance" },
        ],
      },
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
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <header className="sticky top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-3">
          <Link href="/solar" className="flex items-center gap-2.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="font-semibold tracking-tight text-sm sm:text-base">
              SUNGRID
            </span>
            <span className="hidden sm:inline-block text-[11px] text-[#6E6E73] font-mono px-2 py-0.5 rounded-full border border-black/10 bg-black/[0.03]">
              SOLAR NG
            </span>
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-sm bg-black/[0.04] rounded-full px-3.5 py-1.5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Itel, Felicity, Deye, Jinko..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAgentOpen(true)}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-amber-500/50 bg-amber-400/15 text-[#1D1D1F] hover:bg-amber-400/25 transition"
            >
              24/7 AI Agent
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="text-xs font-medium px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white hover:bg-black/85 transition"
            >
              Bag ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <TursanHeroSlider
        slides={SOLAR_SLIDES}
        theme="solar"
        primaryLabel="Shop Solar Systems"
        onPrimaryAction={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
        onAgentAction={() => setAgentOpen(true)}
      />

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
              Storefront Catalog
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
              Shop by Category ({filtered.length})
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  category === tab.key
                    ? "bg-amber-400 text-[#1D1D1F] font-semibold shadow-2xs"
                    : "bg-white/80 text-[#6E6E73] hover:text-[#1D1D1F] border border-black/10"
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
              className="bg-white/85 backdrop-blur-md border border-black/10 hover:border-amber-400 rounded-3xl p-4 flex flex-col justify-between transition shadow-2xs"
            >
              <div>
                <Link
                  href={`/solar/${p.id}`}
                  className="block relative aspect-[4/3] bg-[#F5F5F7] rounded-2xl overflow-hidden mb-3"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ mixBlendMode: "multiply" }}
                    className="w-full h-full object-contain p-2"
                  />
                  {p.badge && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-[#1D1D1F] text-[10px] font-bold">
                      {p.badge}
                    </span>
                  )}
                </Link>
                <span className="text-[11px] font-mono text-amber-700">
                  {p.location} • {p.condition}
                </span>
                <Link href={`/solar/${p.id}`}>
                  <h3 className="text-sm font-bold text-[#1D1D1F] hover:text-amber-700 mt-1 line-clamp-2">
                    {p.name}
                  </h3>
                </Link>
                <p className="text-xs text-[#6E6E73] mt-1.5 line-clamp-2">
                  {p.description}
                </p>
                <p className="text-lg font-bold text-[#1D1D1F] mt-3">
                  {formatNaira(p.price)}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={`/solar/${p.id}`}
                  className="py-2 text-center rounded-full border border-black/15 hover:bg-black/5 text-xs font-medium"
                >
                  Details
                </Link>
                <button
                  onClick={() => addToCart(p)}
                  className="py-2 rounded-full bg-amber-400 hover:bg-amber-500 text-[#1D1D1F] text-xs font-bold"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="calculator" className="bg-white/70 border-t border-black/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-black/10 rounded-3xl p-6 space-y-5 shadow-2xs">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                Power-24 Load Calculator
              </span>
              <h2 className="text-2xl font-bold tracking-tight mt-1">
                Calculate Your Solar Load &amp; Get a Recommendation
              </h2>
            </div>

            <div className="divide-y divide-black/5">
              {APPLIANCE_PRESETS.map((item) => {
                const qty = counts[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1D1D1F]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#6E6E73]">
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
                        className="w-8 h-8 rounded-full border border-black/15 text-sm font-bold hover:bg-black/5"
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
                        className="w-8 h-8 rounded-full border border-black/15 text-sm font-bold hover:bg-black/5"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#1D1D1F]">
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

          <div className="lg:col-span-5 bg-white border border-amber-400/60 rounded-3xl p-6 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between bg-amber-400/15 border border-amber-400/30 rounded-2xl p-4">
              <div>
                <p className="text-xs text-[#6E6E73]">Peak Load</p>
                <p className="text-xl font-bold text-[#1D1D1F]">{totalWatts}W</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#6E6E73]">Daily Energy Need</p>
                <p className="text-xl font-bold text-amber-700">{dailyKwh} kWh</p>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-700 font-semibold">
                Recommended Setup
              </span>
              <div className="bg-[#F5F5F7] rounded-2xl p-3 mt-2 mb-3">
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  style={{ mixBlendMode: "multiply" }}
                  className="w-full h-36 object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-[#1D1D1F]">
                {recommendedProduct.name}
              </h3>
              <p className="text-xs text-[#6E6E73] mt-1">
                {recommendedProduct.description}
              </p>
              <p className="text-2xl font-bold text-[#1D1D1F] mt-3">
                {formatNaira(recommendedProduct.price)}
              </p>
            </div>

            {quoteStatus && (
              <p className="text-xs font-semibold text-amber-950 bg-amber-400/20 border border-amber-400/40 rounded-xl p-2.5">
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
                className="w-full py-3 rounded-full bg-amber-400 hover:bg-amber-500 text-[#1D1D1F] font-bold text-xs uppercase tracking-wider"
              >
                Add Recommended System to Bag
              </button>
              <button
                type="button"
                onClick={handleSaveQuote}
                className="w-full py-2.5 rounded-full border border-black/15 text-[#1D1D1F] hover:bg-black/5 font-semibold text-xs uppercase tracking-wider"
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
