"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { GENERATOR_PRODUCTS, formatNaira } from "@/lib/catalog";
import { GENERATOR_ADDONS, getGalleryImages } from "@/lib/mediaAndAddons";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

export default function GeneratorDetailPage() {
  const params = useParams();
  const gen = GENERATOR_PRODUCTS.find((g) => g.id === params.id) || GENERATOR_PRODUCTS[0];
  const gallery = getGalleryImages("generators", gen.image);

  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeAddons = GENERATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalWithAddons =
    gen.price + activeAddons.reduce((sum, a) => sum + a.price, 0);

  const checkoutItems: CheckoutItem[] = [
    { id: gen.id, name: gen.name, price: gen.price, qty: 1 },
    ...activeAddons.map((a) => ({ id: a.id, name: `Add-On: ${a.name}`, price: a.price, qty: 1 })),
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="border-b border-neutral-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/generators" className="font-mono text-xs font-bold uppercase text-red-700 hover:underline">
            ← Back to Generator Inventory
          </Link>
          <button onClick={() => setAgentOpen(true)} className="px-4 py-2 bg-red-600 text-white font-mono text-xs font-bold uppercase rounded-sm">
            Call 24/7 AI Engineer
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/3] bg-neutral-100 rounded-sm overflow-hidden border border-neutral-200">
            <img src={activeImg} alt={gen.name} style={{ mixBlendMode: "multiply" }} className="w-full h-full object-contain p-3" />
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImg(img)}
                className={`aspect-[4/3] rounded-sm overflow-hidden border-2 transition ${
                  activeImg === img ? "border-red-600" : "border-neutral-200 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`${gen.name} view ${idx + 1}`} style={{ mixBlendMode: "multiply" }} className="w-full h-full object-contain p-3" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block px-2.5 py-1 bg-red-100 text-red-700 font-mono text-xs font-bold uppercase rounded-sm">
            {gen.kva} • {gen.condition} • {gen.location}
          </span>
          <h1 className="text-3xl font-extrabold">{gen.name}</h1>
          <p className="font-mono text-3xl font-extrabold text-red-700">{formatNaira(totalWithAddons)}</p>
          <p className="text-sm text-neutral-600 leading-relaxed">{gen.description}</p>

          <div className="border-t border-neutral-200 pt-4">
            <h2 className="font-mono text-xs font-bold uppercase text-neutral-500 mb-3">Engineering Specs &amp; Benefits</h2>
            <ul className="space-y-2 text-sm text-neutral-800">
              {gen.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-600 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-neutral-200 pt-4">
            <h2 className="font-mono text-xs font-bold uppercase text-neutral-500 mb-3">Industrial Add-Ons &amp; Commissioning</h2>
            <div className="space-y-2">
              {GENERATOR_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start justify-between gap-3 p-3 border rounded-sm cursor-pointer transition ${
                      checked ? "border-red-600 bg-red-50/60" : "border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-1 accent-red-600"
                      />
                      <div>
                        <p className="text-xs font-bold text-neutral-900">{addon.name}</p>
                        <p className="text-[11px] text-neutral-500">{addon.note}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-red-700 shrink-0">
                      +{formatNaira(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button onClick={() => setCheckoutOpen(true)} className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase rounded-sm">
              Order Now — {formatNaira(totalWithAddons)}
            </button>
            <button onClick={() => setAgentOpen(true)} className="py-3.5 px-5 border-2 border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white font-mono text-xs font-bold uppercase rounded-sm">
              Speak to AI Sizing Desk
            </button>
          </div>
        </div>
      </main>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={checkoutItems}
        brandName="NaijaPower.NG"
        whatsappNumber="2348000002470"
        theme="generators"
        checkoutLabel="Generator Order Checkout"
      />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="generators" brandName="NaijaPower.NG" />
    </div>
  );
}
