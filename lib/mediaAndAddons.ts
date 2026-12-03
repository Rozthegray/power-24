export interface ProductAddon {
  id: string;
  name: string;
  price: number;
  note: string;
}

export const SOLAR_ADDONS: ProductAddon[] = [
  {
    id: "addon-solar-install",
    name: "Professional Installation & Aluminum Roof Mounting Kit",
    price: 120000,
    note: "Certified engineers + rails, bolts & DC cabling",
  },
  {
    id: "addon-solar-protection",
    name: "AC/DC Surge Protector + Breaker Box + Auto Fire Ball",
    price: 95000,
    note: "Full lightning & grid-fluctuation protection",
  },
  {
    id: "addon-solar-extra-panel",
    name: "Add 2x Extra Jinko 650W Bifacial Panels",
    price: 240000,
    note: "Boost daytime harvest & faster battery recharge",
  },
  {
    id: "addon-solar-wifi",
    name: "Smart WiFi Monitoring Dongle + Mobile App Setup",
    price: 45000,
    note: "Track battery % & solar yield from your phone",
  },
];

export const GENERATOR_ADDONS: ProductAddon[] = [
  {
    id: "addon-gen-ats",
    name: "Automatic Transfer Switch (ATS) Changeover Panel",
    price: 380000,
    note: "Auto-starts generator within 5 seconds of NEPA outage",
  },
  {
    id: "addon-gen-install",
    name: "Crane Offloading, Concrete Pad & Commissioning",
    price: 250000,
    note: "Full Lagos/Abuja site positioning & load-bank test",
  },
  {
    id: "addon-gen-cable",
    name: "Armoured 4-Core Power Cable (25m) + 125A Industrial Plug",
    price: 185000,
    note: "Heavy-duty copper cabling to main distribution board",
  },
  {
    id: "addon-gen-service",
    name: "12-Month Preventive Maintenance Pack (4 Services)",
    price: 220000,
    note: "Genuine Perkins oil, fuel & air filters included",
  },
];

const SOLAR_GALLERY = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
];

const GENERATOR_GALLERY = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80",
];

const REAL_ESTATE_GALLERY = [
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
];

export function getGalleryImages(
  niche: "solar" | "generators" | "realestate",
  primaryImage: string
): string[] {
  const pool =
    niche === "solar"
      ? SOLAR_GALLERY
      : niche === "generators"
      ? GENERATOR_GALLERY
      : REAL_ESTATE_GALLERY;

  const extras = pool.filter((url) => url !== primaryImage).slice(0, 3);
  return [primaryImage, ...extras];
}
