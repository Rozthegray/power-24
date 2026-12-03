"use client";

import { useState } from "react";
import VoiceAgentModal from "@/components/VoiceAgentModal";

interface Property {
  title: string;
  location: string;
  region: string;
  priceNGN: number;
  beds: number;
  baths: number;
  sqm: number;
  titleDoc: string;
  image: string;
}

const PROPERTIES: Property[] = [
  { title: "Banana Island Waterfront Villa", location: "Ikoyi, Lagos", region: "Ikoyi", priceNGN: 2450000000, beds: 6, baths: 7, sqm: 920, titleDoc: "Federal C of O", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80" },
  { title: "Victoria Island Sky Residence", location: "Victoria Island, Lagos", region: "Victoria Island", priceNGN: 980000000, beds: 4, baths: 4, sqm: 410, titleDoc: "Governor's Consent", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80" },
  { title: "Maitama Diplomatic Residence", location: "Maitama, Abuja", region: "Abuja", priceNGN: 1650000000, beds: 5, baths: 6, sqm: 780, titleDoc: "FCDA C of O", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80" },
  { title: "Lekki Phase 1 Courtyard Home", location: "Lekki Phase 1, Lagos", region: "Lekki", priceNGN: 460000000, beds: 4, baths: 5, sqm: 380, titleDoc: "Governor's Consent", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80" },
  { title: "Old Ikoyi Garden Pavilion", location: "Old Ikoyi, Lagos", region: "Ikoyi", priceNGN: 1890000000, beds: 5, baths: 5, sqm: 690, titleDoc: "Federal C of O", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80" },
  { title: "Eko Atlantic Ocean Tower Suite", location: "Eko Atlantic, Lagos", region: "Eko Atlantic", priceNGN: 1150000000, beds: 3, baths: 4, sqm: 340, titleDoc: "Registered Title", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" },
];

export default function RealEstatePage() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [region, setRegion] = useState("all");
  const [agentOpen, setAgentOpen] = useState(false);

  const formatPrice = (ngn: number) => {
    if (currency === "NGN") {
      return ngn >= 1_000_000_000
        ? `₦${(ngn / 1_000_000_000).toFixed(2)}B`
        : `₦${Math.round(ngn / 1_000_000)}M`;
    }
    return `$${Math.round(ngn / 1580).toLocaleString("en-US")}`;
  };

  const filtered = region === "all" ? PROPERTIES : PROPERTIES.filter((p) => p.region === region);

  const openWhatsApp = (p: Property) => {
    const msg = `Hello Havenly Nigeria,\nI would like to book an inspection / escrow hold for:\n• ${p.title} (${p.location})\n• Price: ${formatPrice(p.priceNGN)}`;
    window.open(`https://wa.me/2348004283659?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A18]">
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div>
            <span className="font-serif text-2xl font-semibold text-[#162B22] block leading-none">Havenly</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C5A3C] font-medium">Lagos • Abuja</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex border border-black/20 rounded-sm overflow-hidden text-xs font-medium">
              <button onClick={() => setCurrency("NGN")} className={`px-2.5 py-1.5 ${currency === "NGN" ? "bg-[#162B22] text-white" : ""}`}>NGN ₦</button>
              <button onClick={() => setCurrency("USD")} className={`px-2.5 py-1.5 ${currency === "USD" ? "bg-[#162B22] text-white" : ""}`}>USD $</button>
            </div>
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 text-xs font-medium border border-[#162B22] text-[#162B22] hover:bg-[#162B22] hover:text-white rounded-sm transition">
              Call 24/7 Agent Now
            </button>
          </div>
        </div>
      </header>

      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80" alt="Luxury residence" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/90 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full py-16">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C5A3C] font-semibold mb-4">Private Nigerian Portfolio • Global Standards</p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.08]">
              Discover Your Perfect <span className="text-[#162B22] italic">Home</span>
            </h1>
            <p className="mt-5 text-base text-black/75 leading-relaxed">
              Curated waterfront villas, diplomatic residences, and sky penthouses across Ikoyi, Banana Island, Victoria Island, and Maitama—with verified titles and 24/7 AI concierge.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#properties" className="px-6 py-3 text-sm font-medium border border-[#162B22] text-[#162B22] hover:bg-[#162B22] hover:text-white rounded-sm transition">
                Browse Properties →
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-6 py-3 text-sm font-medium bg-[#162B22] text-[#F8F6F1] hover:opacity-90 rounded-sm transition">
                Speak to 24/7 Advisor
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="properties" className="py-16 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C5A3C] font-semibold mb-1">Our Portfolio</p>
            <h2 className="font-serif text-3xl font-medium">Featured Properties</h2>
          </div>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="bg-white border border-black/20 px-3 py-2 text-xs rounded-sm">
            <option value="all">All Prime Addresses</option>
            <option value="Ikoyi">Ikoyi &amp; Banana Island</option>
            <option value="Victoria Island">Victoria Island</option>
            <option value="Eko Atlantic">Eko Atlantic</option>
            <option value="Lekki">Lekki Phase 1</option>
            <option value="Abuja">Maitama, Abuja</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((p) => (
            <article key={p.title} className="flex flex-col">
              <div className="relative overflow-hidden rounded-sm bg-[#EFECE4]">
                <img src={p.image} alt={p.title} className="w-full h-64 object-cover" />
                <span className="absolute top-3 left-3 bg-[#F8F6F1]/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#162B22]">
                  {p.location}
                </span>
              </div>
              <div className="pt-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium">{p.title}</h3>
                    <span className="text-base font-semibold text-[#162B22] shrink-0">{formatPrice(p.priceNGN)}</span>
                  </div>
                  <p className="mt-2 text-xs text-black/65">{p.beds} Beds • {p.baths} Baths • {p.sqm} m² • {p.titleDoc}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-black/15 flex items-center justify-between">
                  <button onClick={() => openWhatsApp(p)} className="text-xs font-semibold text-[#162B22] underline underline-offset-4">
                    WhatsApp Checkout →
                  </button>
                  <button onClick={() => setAgentOpen(true)} className="text-xs font-medium text-[#8C5A3C] hover:underline">
                    Call 24/7 Agent
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="realestate" brandName="Havenly Nigeria" />
    </div>
  );
}
