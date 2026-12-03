"use client";

import { useState } from "react";
import { formatNaira } from "@/lib/catalog";

export interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CheckoutItem[];
  onUpdateQty?: (id: string, delta: number) => void;
  brandName: string;
  whatsappNumber: string;
  theme: "solar" | "generators" | "realestate";
  checkoutLabel?: string;
}

export default function CheckoutDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  brandName,
  whatsappNumber,
  theme,
  checkoutLabel = "Order Checkout",
}: CheckoutDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Lagos");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const accentBg =
    theme === "solar"
      ? "bg-amber-400 hover:bg-amber-500 text-slate-950"
      : theme === "generators"
      ? "bg-red-600 hover:bg-red-700 text-white"
      : "bg-[#162B22] hover:opacity-90 text-white";

  const secondaryBorder =
    theme === "solar"
      ? "border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white"
      : theme === "generators"
      ? "border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white"
      : "border-[#162B22] text-[#162B22] hover:bg-[#162B22] hover:text-white";

  const handlePaystack = async () => {
    if (items.length === 0) return;
    if (!email.trim()) {
      setStatusMsg("Please enter your email address for Paystack receipt.");
      return;
    }
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          amountNaira: total,
          reference: `${theme.toUpperCase()}-${Date.now()}`,
          metadata: { name, phone, location, items },
        }),
      });
      const data = await res.json();
      if (data.authorization_url) {
        window.location.href = data.authorization_url;
      } else if (data.demoMode) {
        setStatusMsg(`Paystack Reference ${data.reference} initialized! Order reserved for ${name || email}.`);
      } else {
        setStatusMsg(data.error || "Could not start Paystack checkout.");
      }
    } catch {
      setStatusMsg("Network error initializing Paystack.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    if (items.length === 0) return;
    const lines = items.map((i) => `• ${i.qty}x ${i.name} (${formatNaira(i.price * i.qty)})`).join("\n");
    const msg = `Hello ${brandName},\nI want to complete my order:\n\n${lines}\n\nTotal: ${formatNaira(total)}\nName: ${name || "Customer"}\nPhone: ${phone || "Not provided"}\nLocation: ${location}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <div className="fixed inset-0 z-50">
      <div onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
      <div className="absolute right-0 inset-y-0 w-full max-w-md bg-white shadow-2xl flex flex-col text-slate-900">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold">{checkoutLabel}</h3>
            <p className="text-xs text-slate-500">Pay instantly via Paystack or WhatsApp</p>
          </div>
          <button onClick={onClose} className="px-2.5 py-1 border border-slate-300 text-xs font-bold rounded-sm">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <p className="text-center py-12 text-slate-400 text-sm">No items selected yet.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 p-3 border border-slate-200 rounded-sm">
                <div className="flex-1">
                  <p className="text-xs font-bold">{item.name}</p>
                  <p className="text-xs font-semibold text-slate-600 mt-0.5">{formatNaira(item.price)}</p>
                </div>
                {onUpdateQty && (
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onUpdateQty(item.id, -1)} className="w-6 h-6 border text-xs font-bold">-</button>
                    <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)} className="w-6 h-6 border text-xs font-bold">+</button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="px-3 py-2 border border-slate-300 bg-white text-xs rounded-sm" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp Phone" className="px-3 py-2 border border-slate-300 bg-white text-xs rounded-sm" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email (for Paystack)" className="px-3 py-2 border border-slate-300 bg-white text-xs rounded-sm" />
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City / State" className="px-3 py-2 border border-slate-300 bg-white text-xs rounded-sm" />
          </div>

          <div className="flex items-center justify-between pt-2 text-sm font-extrabold">
            <span>Total</span>
            <span className="text-lg">{formatNaira(total)}</span>
          </div>

          {statusMsg && (
            <div className="p-2.5 text-xs bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-sm">
              {statusMsg}
            </div>
          )}

          <button disabled={loading || items.length === 0} onClick={handlePaystack} className={`w-full py-3 rounded-sm font-bold text-xs uppercase tracking-wider transition ${accentBg}`}>
            {loading ? "Connecting to Paystack..." : `Pay ${formatNaira(total)} with Paystack`}
          </button>

          <button disabled={items.length === 0} onClick={handleWhatsApp} className={`w-full py-3 rounded-sm border font-bold text-xs uppercase tracking-wider transition ${secondaryBorder}`}>
            Complete Order on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
