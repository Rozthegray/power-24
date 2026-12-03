"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { REAL_ESTATE_LISTINGS, formatNaira } from "@/lib/catalog";
import { getGalleryImages } from "@/lib/mediaAndAddons";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer from "@/components/CheckoutDrawer";

export default function RealEstateDetailPage() {
  const params = useParams();
  const prop = REAL_ESTATE_LISTINGS.find((p) => p.id === params.id) || REAL_ESTATE_LISTINGS[0];
  const gallery = getGalleryImages("realestate", prop.image);

  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A18]">
      <header className="border-b border-black/10 bg-[#F8F6F1] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/realestate" className="text-xs font-bold uppercase tracking-wider text-[#162B22] hover:underline">
            ← Back to Properties
          </Link>
          <button onClick={() => setAgentOpen(true)} className="px-4 py-2 bg-[#162B22] text-white text-xs font-semibold rounded-sm">
            Call 24/7 AI Advisor
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/3] bg-[#EFECE4] rounded-sm overflow-hidden border border-black/10">
            <img src={activeImg} alt={prop.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImg(img)}
                className={`aspect-[4/3] rounded-sm overflow-hidden border-2 transition ${
                  activeImg === img ? "border-[#162B22]" : "border-black/10 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`${prop.title} view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="p-4 bg-white border border-black/10 rounded-sm flex flex-wrap justify-between gap-2 text-xs">
            <span><strong>Land / Size:</strong> {prop.sqm} sqm</span>
            <span><strong>Bedrooms:</strong> {prop.beds} Ensuite</span>
            <span><strong>Title:</strong> {prop.titleDoc}</span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C5A3C] font-semibold">{prop.location}</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium">{prop.title}</h1>
          <p className="text-3xl font-bold text-[#162B22]">{formatNaira(prop.priceNGN)}</p>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-black/50 mb-2">Building Description</h2>
            <p className="text-sm text-black/80 leading-relaxed">{prop.description}</p>
          </div>

          <div className="border-t border-black/10 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-black/50 mb-3">Key Building Benefits</h2>
            <ul className="space-y-2 text-sm text-black/85">
              {prop.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#162B22] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-white border border-black/15 rounded-sm space-y-3">
            <p className="text-xs text-black/70">
              Lock a <strong>48-Hour Escrow Hold &amp; Chauffeur Inspection</strong> for <strong>{formatNaira(prop.inspectionFeeNGN)}</strong> (100% credited toward purchase or refundable upon verification).
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => setCheckoutOpen(true)} className="flex-1 py-3.5 bg-[#162B22] text-white text-xs font-bold uppercase tracking-wider rounded-sm">
                Building Checkout (Paystack / WhatsApp)
              </button>
              <button onClick={() => setAgentOpen(true)} className="py-3.5 px-5 border border-[#162B22] text-[#162B22] text-xs font-bold uppercase tracking-wider rounded-sm">
                Speak to 24/7 Agent
              </button>
            </div>
          </div>
        </div>
      </main>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={[{ id: prop.id, name: `48-Hr Escrow Hold & Inspection: ${prop.title}`, price: prop.inspectionFeeNGN, qty: 1 }]}
        brandName="Havenly Nigeria"
        whatsappNumber="2348004283659"
        theme="realestate"
        checkoutLabel="Building Reservation Checkout"
      />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="realestate" brandName="Havenly Nigeria" />
    </div>
  );
}
