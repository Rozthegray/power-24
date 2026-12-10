"use client";

import { useState } from "react";
import Link from "next/link";
import { REAL_ESTATE_LISTINGS } from "@/lib/catalog";
import VoiceAgentModal from "@/components/VoiceAgentModal";

export default function RealEstatePage() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [region, setRegion] = useState("all");
  const [agentOpen, setAgentOpen] = useState(false);

  const formatPrice = (ngn: number) => {
    if (currency === "NGN") {
      return ngn >= 1_000_000_000 ? `₦${(ngn / 1_000_000_000).toFixed(2)}B` : `₦${Math.round(ngn / 1_000_000)}M`;
    }
    return `$${Math.round(ngn / 1580).toLocaleString("en-US")}`;
  };

  const filtered = region === "all" ? REAL_ESTATE_LISTINGS : REAL_ESTATE_LISTINGS.filter((p) => p.region === region);

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A18]">
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/realestate">
            <span className="font-serif text-2xl font-semibold text-[#162B22] block leading-none">Havenly</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C5A3C] font-medium">Lagos • Abuja • Enugu</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="inline-flex border border-black/20 rounded-sm overflow-hidden text-xs font-medium">
              <button onClick={() => setCurrency("NGN")} className={`px-2.5 py-1.5 ${currency === "NGN" ? "bg-[#162B22] text-white" : ""}`}>NGN ₦</button>
              <button onClick={() => setCurrency("USD")} className={`px-2.5 py-1.5 ${currency === "USD" ? "bg-[#162B22] text-white" : ""}`}>USD $</button>
            </div>
            <button onClick={() => setAgentOpen(true)} className="px-4 py-2 text-xs font-semibold bg-[#162B22] text-white rounded-sm">
              Call 24/7 AI Advisor
            </button>
          </div>
        </div>
      </header>

      <section className="relative min-h-[480px] flex items-center overflow-hidden border-b border-black/10">
        <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80" alt="Luxury home" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/90 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C5A3C] font-semibold mb-3">16 Verified Architectural Listings</p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.08]">
              Discover Your Perfect <span className="text-[#162B22] italic">Home</span>
            </h1>
            <p className="mt-4 text-base text-black/75">
              Verified C of O &amp; Governor&apos;s Consent residences across Ikoyi, Banana Island, Lekki, Maitama, Asokoro, and Enugu—with instant building checkout &amp; 24/7 AI concierge.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#properties" className="px-6 py-3 text-sm font-semibold border border-[#162B22] text-[#162B22] hover:bg-[#162B22] hover:text-white rounded-sm transition">
                Browse Portfolio →
              </a>
              <button onClick={() => setAgentOpen(true)} className="px-6 py-3 text-sm font-semibold bg-[#162B22] text-white rounded-sm">
                Speak to 24/7 Advisor
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="properties" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C5A3C] font-semibold mb-1">Verified Portfolio</p>
            <h2 className="font-serif text-3xl font-medium">Featured Residences ({filtered.length})</h2>
          </div>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="bg-white border border-black/20 px-3 py-2 text-xs rounded-sm">
            <option value="all">All Prime Locations</option>
            <option value="Ikoyi">Ikoyi &amp; Banana Island</option>
            <option value="Lekki">Lekki &amp; Ajah</option>
            <option value="Eko Atlantic">Eko Atlantic</option>
            <option value="Ikeja">Ikeja GRA</option>
            <option value="Abuja">Abuja (Maitama / Asokoro / Guzape / Apo)</option>
            <option value="Enugu">Enugu Centenary City</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((p) => (
            <article key={p.id} className="flex flex-col bg-white border border-black/10 rounded-sm overflow-hidden">
              <Link href={`/realestate/${p.id}`} className="relative h-60 bg-[#EFECE4] block">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 bg-[#F8F6F1]/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-semibold text-[#162B22]">
                  {p.location}
                </span>
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/realestate/${p.id}`}>
                      <h3 className="font-serif text-lg font-medium hover:text-[#162B22]">{p.title}</h3>
                    </Link>
                  </div>
                  <p className="text-lg font-bold text-[#162B22] mt-1">{formatPrice(p.priceNGN)}</p>
                  <p className="mt-1.5 text-xs text-black/60">{p.beds} Beds • {p.sqm} sqm • {p.titleDoc}</p>
                  <p className="mt-2 text-xs text-black/70 line-clamp-2">{p.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-between">
                  <Link href={`/realestate/${p.id}`} className="text-xs font-bold text-[#162B22] underline underline-offset-4">
                    Building Details &amp; Checkout →
                  </Link>
                  <button onClick={() => setAgentOpen(true)} className="text-xs font-semibold text-[#8C5A3C] hover:underline">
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
