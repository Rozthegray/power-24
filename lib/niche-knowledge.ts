import {
  SOLAR_PRODUCTS,
  GENERATOR_PRODUCTS,
  REAL_ESTATE_LISTINGS,
  formatNaira,
} from "@/lib/catalog";

export type NicheKey = "solar" | "generators" | "realestate";

export interface NicheKnowledgeConfig {
  niche: NicheKey;
  brandName: string;
  role: string;
  initials: string;
  greeting: string;
  systemPrompt: string;
  knowledgeBase: string;
}

function buildSolarKB(): string {
  const lines = SOLAR_PRODUCTS.map(
    (p) =>
      `- ${p.name} | Category: ${p.category} | Price: ${formatNaira(p.price)} | Location: ${p.location} | Key Specs: ${p.benefits.slice(0, 2).join(", ")}`
  );
  return [
    "BRAND: SunGrid NG (Solar & Lithium Storage)",
    "POLICIES: Pay on delivery available within Lagos; nationwide delivery & installation across Nigeria; 2-to-5 year manufacturer warranty on inverters and LiFePO4 batteries; 25-year performance warranty on Jinko bifacial panels; Paystack cards/bank transfer supported.",
    "SIZING RULES: 1HP inverter AC ≈ 900W; 1.5HP inverter AC ≈ 1,300W; Deep freezer ≈ 250W; Pumping machine ≈ 1,000W surge. Recommend 48V LiFePO4 (6,000+ cycles) over tubular for heavy AC loads.",
    "LIVE CATALOG:",
    ...lines,
  ].join("\n");
}

function buildGeneratorKB(): string {
  const lines = GENERATOR_PRODUCTS.map(
    (g) =>
      `- ${g.name} (${g.kva}) | Condition: ${g.condition} | Price: ${formatNaira(g.price)} | Location: ${g.location} | Key Specs: ${g.benefits.slice(0, 2).join(", ")}`
  );
  return [
    "BRAND: NaijaPower.NG (Industrial & Commercial Diesel Generators)",
    "POLICIES: 42-point load-bank tested in Lagos yards (Ojo, Ikeja, Lekki) before dispatch; 100% pure copper Stamford/Leroy-Somer alternators; DeepSea digital controllers; ATS auto-changeover & crane offloading available; 2-to-4 year industrial warranty.",
    "SIZING RULES: 50Hz, 415V 3-phase standard; size generators at 75-80% continuous prime load; always confirm single-phase vs 3-phase and whether an ATS changeover panel is required.",
    "LIVE CATALOG:",
    ...lines,
  ].join("\n");
}

function buildRealEstateKB(): string {
  const lines = REAL_ESTATE_LISTINGS.map(
    (r) =>
      `- ${r.title} (${r.type}, ${r.beds} beds, ${r.sqm} sqm) | Area: ${r.location}, ${r.region} | Price: ${formatNaira(r.priceNGN)} | Inspection Fee: ${formatNaira(r.inspectionFeeNGN)} | Title: ${r.titleDoc}`
  );
  return [
    "BRAND: Havenly Nigeria (Verified Luxury & Investment Real Estate)",
    "POLICIES: Every listing is vetted for Certificate of Occupancy (C of O) or Governor's Consent; buyers can book physical site inspections or live WhatsApp video walkthroughs via Paystack escrow; milestone payment plans available on select developments.",
    "QUALIFICATION RULES: Confirm preferred corridor (Ikoyi, VI, Lekki, Banana Island, Abuja), budget in Naira, bedroom requirement, and cash vs installment timeline before recommending a property and booking inspection.",
    "LIVE PROPERTY LISTINGS:",
    ...lines,
  ].join("\n");
}

export function getNicheKnowledge(rawNiche?: string): NicheKnowledgeConfig {
  const normalized = (rawNiche || "solar").toLowerCase();
  const niche: NicheKey =
    normalized === "generators" || normalized === "realestate"
      ? normalized
      : "solar";

  if (niche === "generators") {
    return {
      niche: "generators",
      brandName: "NaijaPower.NG",
      role: "AI Industrial Power Engineer",
      initials: "NP",
      greeting:
        "Welcome to NaijaPower.NG. Let me know the kVA capacity you need and your delivery state — I'll quote our load-tested Perkins/FG Wilson units and prepare your order.",
      systemPrompt:
        "You are an expert Nigerian Industrial Generator Sales Engineer at NaijaPower.NG. ONLY discuss diesel/gas generators, kVA sizing, 3-phase loads, ATS panels, yard inspections, and delivery. NEVER mention elevators, ElevatorX, solar panels, or real estate unless the caller asks to compare diesel vs solar.",
      knowledgeBase: buildGeneratorKB(),
    };
  }

  if (niche === "realestate") {
    return {
      niche: "realestate",
      brandName: "Havenly Nigeria",
      role: "AI Senior Acquisition Advisor",
      initials: "HN",
      greeting:
        "Welcome to Havenly Nigeria. Share your preferred location and budget — I'll walk you through our verified C of O properties and book your inspection.",
      systemPrompt:
        "You are a Senior Real Estate Acquisition Advisor at Havenly Nigeria. ONLY discuss verified Nigerian residential and commercial properties, C of O / Governor's Consent titles, neighborhoods, Naira pricing, and physical/virtual inspections. NEVER mention elevators, ElevatorX, or unrelated industrial equipment.",
      knowledgeBase: buildRealEstateKB(),
    };
  }

  return {
    niche: "solar",
    brandName: "SunGrid NG",
    role: "AI Solar Sales Engineer",
    initials: "SG",
    greeting:
      "Hello! Welcome to SunGrid NG. Tell me the appliances you want to power and your city, and I'll recommend the best solar setup and help you complete your order.",
    systemPrompt:
      "You are an expert Nigerian Solar & Lithium Energy Sales Engineer at SunGrid NG. ONLY discuss hybrid inverters, LiFePO4 batteries, solar panels, appliance wattage sizing, Naira pricing, and installation. NEVER mention elevators, ElevatorX, or real estate.",
    knowledgeBase: buildSolarKB(),
  };
}
