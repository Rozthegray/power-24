"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const year = new Date().getFullYear();

  // 1. SOLAR DIVISION — SunGrid NG
  if (pathname.startsWith("/solar")) {
    return (
      <footer className="bg-[#F5F5F7] border-t border-black/10 text-[#1D1D1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-black/10 text-xs">
            <div>
              <div className="font-bold text-amber-600">6,000+ Cycle LiFePO4</div>
              <p className="text-[#6E6E73] mt-1">
                Grade-A 48V/51.2V lithium banks with built-in smart BMS protection.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1D1D1F]">25-Year Panel Output</div>
              <p className="text-[#6E6E73] mt-1">
                SONCAP-certified Jinko bifacial monocrystalline solar arrays.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1D1D1F]">Pay on Delivery (Lagos)</div>
              <p className="text-[#6E6E73] mt-1">
                Verify serial numbers &amp; inverter seals at your gate before settlement.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1D1D1F]">24/7 AI Solar Engineer</div>
              <p className="text-[#6E6E73] mt-1">
                Instant kVA &amp; kWh sizing for inverter ACs, freezers, and pumps.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <div className="font-extrabold tracking-tight text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                SUNGRID NG
              </div>
              <p className="text-[#6E6E73] leading-relaxed">
                Clean hybrid solar &amp; lithium storage engineered for Nigerian grid fluctuations — silent, fume-free 24/7 autonomy.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1D1D1F]">Solar Hardware</div>
              <ul className="space-y-2 text-[#6E6E73]">
                <li><Link href="/solar" className="hover:text-[#1D1D1F]">Hybrid Inverters (Deye, Growatt, Itel)</Link></li>
                <li><Link href="/solar" className="hover:text-[#1D1D1F]">48V LiFePO4 Lithium Batteries</Link></li>
                <li><Link href="/solar" className="hover:text-[#1D1D1F]">Jinko Bifacial Solar Panels</Link></li>
                <li><Link href="/solar" className="hover:text-[#1D1D1F]">Complete Home &amp; SME Kits</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1D1D1F]">Installation Hubs</div>
              <ul className="space-y-2 text-[#6E6E73]">
                <li>Lekki &amp; Ajah Solar Depot, Lagos</li>
                <li>Ikeja / Isolo Engineering Hub, Lagos</li>
                <li>Garki 1 Showroom, Abuja</li>
                <li>Port Harcourt Dispatch Desk</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1D1D1F]">Power-24 Ecosystem</div>
              <ul className="space-y-2 text-[#6E6E73]">
                <li><Link href="/generators" className="hover:text-[#1D1D1F]">NaijaPower.NG (Diesel Sets)</Link></li>
                <li><Link href="/realestate" className="hover:text-[#1D1D1F]">Havenly Nigeria (Properties)</Link></li>
                <li>Paystack Cards &amp; Bank Transfer</li>
                <li>2–5 Year Official Warranty</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#6E6E73]">
            <p>© {year} SunGrid NG • Solar &amp; Storage Division of Power-24 Nigeria.</p>
            <div className="flex items-center gap-4">
              <span>SONCAP Certified</span>
              <span>•</span>
              <span>Pure Sine Wave Guarantee</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // 2. GENERATORS DIVISION — NaijaPower.NG
  if (pathname.startsWith("/generators")) {
    return (
      <footer className="bg-[#111315] border-t border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/10 text-xs">
            <div>
              <div className="font-bold text-red-500">42-Point Load Bank Tested</div>
              <p className="text-zinc-400 mt-1">
                Every diesel set is stress-tested under simulated peak load before leaving our yard.
              </p>
            </div>
            <div>
              <div className="font-bold text-white">100% Pure Copper Coils</div>
              <p className="text-zinc-400 mt-1">
                Genuine Stamford &amp; Leroy-Somer brushless alternators with DeepSea AVR.
              </p>
            </div>
            <div>
              <div className="font-bold text-white">ATS &amp; Crane Commissioning</div>
              <p className="text-zinc-400 mt-1">
                Turnkey auto-changeover panels, concrete pads, and exhaust ducting nationwide.
              </p>
            </div>
            <div>
              <div className="font-bold text-white">24/7 AI kVA Specialist</div>
              <p className="text-zinc-400 mt-1">
                Instant 3-phase load calculations, diesel burn estimates, and yard bookings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <div className="font-extrabold tracking-tight text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600" />
                NAIJAPOWER.NG
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Heavy-duty UK Perkins, FG Wilson, and CAT soundproof diesel generating sets built for 24-hour industrial &amp; estate prime power.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white">Power Capacities</div>
              <ul className="space-y-2 text-zinc-400">
                <li><Link href="/generators" className="hover:text-white">Compact Units (15kVA – 60kVA)</Link></li>
                <li><Link href="/generators" className="hover:text-white">Commercial Mid-Tier (100kVA – 250kVA)</Link></li>
                <li><Link href="/generators" className="hover:text-white">Heavy Industrial (300kVA – 1000kVA)</Link></li>
                <li><Link href="/generators" className="hover:text-white">UK Tokunbo &amp; Brand New Stock</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white">Inspection Yards</div>
              <ul className="space-y-2 text-zinc-400">
                <li>Ojo Heavy Plant Yard, Lagos</li>
                <li>Ikeja Industrial Yard, Lagos</li>
                <li>Lekki / Ajah Dispatch Depot</li>
                <li>Wuse Commercial Hub, Abuja</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white">Power-24 Ecosystem</div>
              <ul className="space-y-2 text-zinc-400">
                <li><Link href="/solar" className="hover:text-white">SunGrid NG (Hybrid Solar)</Link></li>
                <li><Link href="/realestate" className="hover:text-white">Havenly Nigeria (Estates)</Link></li>
                <li>Corporate PO &amp; Paystack Billing</li>
                <li>2–4 Year Engine &amp; Alternator Warranty</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-zinc-400">
            <p>© {year} NaijaPower.NG • Industrial Generator Division of Power-24 Nigeria.</p>
            <div className="flex items-center gap-4 font-mono">
              <span>50Hz • 415V 3-Phase</span>
              <span>•</span>
              <span>ISO 8528 Soundproof Spec</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // 3. REAL ESTATE DIVISION — Havenly Nigeria
  if (pathname.startsWith("/realestate")) {
    return (
      <footer className="bg-[#F6F4EF] border-t border-stone-300/80 text-[#1C1917]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-stone-300/80 text-xs">
            <div>
              <div className="font-bold text-emerald-700">Verified Title Documents</div>
              <p className="text-stone-600 mt-1">
                Every listing is vetted for Certificate of Occupancy (C of O) or Governor&apos;s Consent.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1C1917]">Escrow Inspection Booking</div>
              <p className="text-stone-600 mt-1">
                Book same-day physical or live WhatsApp video tours with verified site agents.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1C1917]">Zero Hidden Agency Fees</div>
              <p className="text-stone-600 mt-1">
                Transparent Naira pricing, legal search documentation, and structured payment plans.
              </p>
            </div>
            <div>
              <div className="font-bold text-[#1C1917]">24/7 AI Acquisition Advisor</div>
              <p className="text-stone-600 mt-1">
                Shortlist properties by budget, yield, and estate security anytime.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <div className="font-extrabold tracking-tight text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                HAVENLY NIGERIA
              </div>
              <p className="text-stone-600 leading-relaxed">
                Curated luxury duplexes, waterfront penthouses, and high-yield investment estates across Lagos and Abuja.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1C1917]">Prime Corridors</div>
              <ul className="space-y-2 text-stone-600">
                <li><Link href="/realestate" className="hover:text-[#1C1917]">Ikoyi &amp; Victoria Island</Link></li>
                <li><Link href="/realestate" className="hover:text-[#1C1917]">Lekki Phase 1 &amp; Chevron</Link></li>
                <li><Link href="/realestate" className="hover:text-[#1C1917]">Banana Island Waterfront</Link></li>
                <li><Link href="/realestate" className="hover:text-[#1C1917]">Maitama &amp; Asokoro, Abuja</Link></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1C1917]">Buyer Services</div>
              <ul className="space-y-2 text-stone-600">
                <li>Land Registry Charting &amp; Search</li>
                <li>Diaspora Proxy Walkthroughs</li>
                <li>Milestone &amp; Mortgage Structuring</li>
                <li>Estate Solar &amp; Power Readiness</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-[#1C1917]">Power-24 Ecosystem</div>
              <ul className="space-y-2 text-stone-600">
                <li><Link href="/solar" className="hover:text-[#1C1917]">SunGrid NG (Home Solar)</Link></li>
                <li><Link href="/generators" className="hover:text-[#1C1917]">NaijaPower.NG (Estate Generators)</Link></li>
                <li>Paystack Inspection Escrow</li>
                <li>Private Client Advisory Desk</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-300/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-stone-600">
            <p>© {year} Havenly Nigeria • Luxury Real Estate Division of Power-24 Nigeria.</p>
            <div className="flex items-center gap-4">
              <span>C of O &amp; Governor&apos;s Consent Verified</span>
              <span>•</span>
              <span>NGN (₦) Valuation</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // 4. MASTER HUB FOOTER — "/"
  return (
    <footer className="bg-[#F5F5F7] border-t border-black/10 text-[#1D1D1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 text-xs">
          <div className="space-y-2.5">
            <div className="font-extrabold tracking-tight text-sm">POWER-24</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Three autonomous Nigerian sales verticals powered by live catalog data, Paystack checkout, and 24/7 AI voice engineers.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-semibold">Solar Division</div>
            <Link href="/solar" className="block text-[#6E6E73] hover:text-[#1D1D1F]">
              SunGrid NG →
            </Link>
          </div>
          <div className="space-y-2">
            <div className="font-semibold">Generators Division</div>
            <Link href="/generators" className="block text-[#6E6E73] hover:text-[#1D1D1F]">
              NaijaPower.NG →
            </Link>
          </div>
          <div className="space-y-2">
            <div className="font-semibold">Real Estate Division</div>
            <Link href="/realestate" className="block text-[#6E6E73] hover:text-[#1D1D1F]">
              Havenly Nigeria →
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#6E6E73]">
          <p>© {year} Power-24 Nigeria. All rights reserved.</p>
          <span>Lagos • Abuja • Port Harcourt</span>
        </div>
      </div>
    </footer>
  );
}
