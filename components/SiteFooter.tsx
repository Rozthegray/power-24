import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#F5F5F7] border-t border-black/10 text-[#1D1D1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Top Trust Guarantees */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-black/10 text-xs">
          <div>
            <div className="font-semibold text-[#1D1D1F]">42-Point Load Tested</div>
            <p className="text-[#6E6E73] mt-1">
              Every inverter, battery bank, and Perkins unit verified before dispatch.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#1D1D1F]">Pay on Delivery (Lagos)</div>
            <p className="text-[#6E6E73] mt-1">
              Inspect hardware at your site before final settlement via Paystack or transfer.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#1D1D1F]">Official Manufacturer Warranty</div>
            <p className="text-[#6E6E73] mt-1">
              2–5 year warranty coverage across Deye, Felicity, Jinko, and UK Perkins builds.
            </p>
          </div>
          <div>
            <div className="font-semibold text-[#1D1D1F]">24/7 AI Engineering Desk</div>
            <p className="text-[#6E6E73] mt-1">
              Instant kVA sizing, load audits, and custom quotes anytime day or night.
            </p>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <div className="font-bold tracking-tight text-sm text-[#1D1D1F]">
              POWER-24
            </div>
            <p className="text-[#6E6E73] leading-relaxed">
              Nigeria&apos;s autonomous energy &amp; property marketplace — pairing verified equipment with 24/7 AI engineering advisory.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#1D1D1F]">Divisions</div>
            <ul className="space-y-2 text-[#6E6E73]">
              <li>
                <Link href="/solar" className="hover:text-[#1D1D1F] transition">
                  SunGrid NG (Solar &amp; Lithium)
                </Link>
              </li>
              <li>
                <Link href="/generators" className="hover:text-[#1D1D1F] transition">
                  NaijaPower.NG (Diesel &amp; Gas)
                </Link>
              </li>
              <li>
                <Link href="/realestate" className="hover:text-[#1D1D1F] transition">
                  Havenly Nigeria (Real Estate)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#1D1D1F]">Dispatch Yards</div>
            <ul className="space-y-2 text-[#6E6E73]">
              <li>Lekki / Ajah Showroom, Lagos</li>
              <li>Ikeja Industrial Yard, Lagos</li>
              <li>Garki 1 &amp; Wuse Hub, Abuja</li>
              <li>Port Harcourt Regional Desk</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#1D1D1F]">Payments &amp; Support</div>
            <ul className="space-y-2 text-[#6E6E73]">
              <li>Paystack Checkout (Cards &amp; Transfer)</li>
              <li>Corporate Purchase Orders</li>
              <li>Same-Day Lagos Delivery</li>
              <li>Nationwide Crane &amp; Technician Dispatch</li>
            </ul>
          </div>
        </div>

        {/* Legal / Bottom Bar */}
        <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#6E6E73]">
          <p>Copyright © {new Date().getFullYear()} Power-24 Nigeria. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>SONCAP &amp; NEMSA Compliant</span>
            <span>•</span>
            <span>NGN (₦) Pricing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
