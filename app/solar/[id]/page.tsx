"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SOLAR_PRODUCTS, formatNaira } from "@/lib/catalog";
import { SOLAR_ADDONS, getGalleryImages } from "@/lib/mediaAndAddons";
import VoiceAgentModal from "@/components/VoiceAgentModal";
import CheckoutDrawer, { CheckoutItem } from "@/components/CheckoutDrawer";

export default function SolarDetailPage() {
  const params = useParams();
  const product = SOLAR_PRODUCTS.find((p) => p.id === params.id) || SOLAR_PRODUCTS[0];
  const gallery = getGalleryImages("solar", product.image);

  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeAddons = SOLAR_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalWithAddons =
    product.price + activeAddons.reduce((sum, a) => sum + a.price, 0);

  const checkoutItems: CheckoutItem[] = [
    { id: product.id, name: product.name, price: product.price, qty: 1 },
    ...activeAddons.map((a) => ({ id: a.id, name: `Add-On: ${a.name}`, price: a.price, qty: 1 })),
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/solar" className="text-xs font-bold uppercase tracking-wider text-emerald-800 hover:underline">
            ← Back to Solar Store
          </Link>
          <button onClick={() => setAgentOpen(true)} className="px-4 py-2 rounded-sm bg-amber-400 text-slate-950 text-xs font-extrabold">
            Ask 24/7 AI Engineer
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/3] bg-slate-100 rounded-sm overflow-hidden border border-slate-200">
            <img src={activeImg} alt={product.name} style={{ mixBlendMode: "multiply" }} className="w-full h-full object-contain p-3" />
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImg(img)}
                className={`aspect-[4/3] rounded-sm overflow-hidden border-2 transition ${
                  activeImg === img ? "border-amber-500" : "border-slate-200 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} style={{ mixBlendMode: "multiply" }} className="w-full h-full object-contain p-3" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase rounded-sm">
            {product.category} • {product.condition} • {product.location}
          </span>
          <h1 className="text-3xl font-extrabold text-slate-950">{product.name}</h1>
          <p className="text-3xl font-extrabold text-amber-600">{formatNaira(totalWithAddons)}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Key Benefits &amp; Specs</h2>
            <ul className="space-y-2 text-sm text-slate-800">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Optional Solar Add-Ons</h2>
            <div className="space-y-2">
              {SOLAR_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start justify-between gap-3 p-3 border rounded-sm cursor-pointer transition ${
                      checked ? "border-amber-500 bg-amber-50/60" : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-1 accent-emerald-700"
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{addon.name}</p>
                        <p className="text-[11px] text-slate-500">{addon.note}</p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-800 shrink-0">
                      +{formatNaira(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button onClick={() => setCheckoutOpen(true)} className="flex-1 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-sm">
              Buy Now — {formatNaira(totalWithAddons)}
            </button>
            <button onClick={() => setAgentOpen(true)} className="py-3.5 px-5 border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white font-bold text-xs uppercase tracking-wider rounded-sm">
              Call 24/7 AI Agent
            </button>
          </div>
        </div>
      </main>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={checkoutItems}
        brandName="SunGrid NG"
        whatsappNumber="2348007864743"
        theme="solar"
        checkoutLabel="Solar Direct Checkout"
      />
      <VoiceAgentModal isOpen={agentOpen} onClose={() => setAgentOpen(false)} niche="solar" brandName="SunGrid NG" />
    </div>
  );
}
