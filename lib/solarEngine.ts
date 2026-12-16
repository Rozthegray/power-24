export interface DetectedAppliance { id: string; name: string; qty: number; watts: number; surgeMultiplier: number; dutyCycle: number; hoursPerDay: number; dailyWh: number; }
export interface SolarQuoteLine { item: string; spec: string; qty: number; unitPriceNGN: number; totalNGN: number; }
export interface SolarCalculationResult {
  city: string; peakSunHours: number; totalRunningWatts: number; peakSurgeWatts: number; dailyEnergyWh: number; dailyEnergyKwh: number;
  recommendedInverterKva: number; systemVoltage: 12 | 24 | 48; inverterLabel: string; batteryKwh: number; batteryModules: number; batteryLabel: string;
  panelWatts: number; panelCount: number; arrayKwp: number; backupHoursAvg: number; monthlyFuelSavingsNGN: number;
  appliances: DetectedAppliance[]; boq: SolarQuoteLine[]; equipmentTotalNGN: number; installationTotalNGN: number; turnkeyTotalNGN: number;
  recommendedKitId: string; recommendedKitName: string; engineeringNotes: string[];
}
const APPLIANCE_DB = [
  { id: 'ac_2hp', name: '2HP Split / Standing AC', keys: ['2hp', '2 hp', 'standing ac'], watts: 1850, surge: 2.8, duty: 0.70, hours: 8, burst: false },
  { id: 'ac_15hp', name: '1.5HP Split AC', keys: ['1.5hp', '1.5 hp'], watts: 1350, surge: 2.6, duty: 0.65, hours: 8, burst: false },
  { id: 'ac_1hp', name: '1HP Split AC', keys: ['1hp', '1 hp', 'split ac', 'bedroom ac', 'ac', 'acs'], watts: 950, surge: 2.6, duty: 0.65, hours: 8, burst: false },
  { id: 'hair_dryer', name: 'Salon Hair Dryer', keys: ['hair dryer', 'hair dryers', 'hand dryer'], watts: 1600, surge: 1.2, duty: 0.50, hours: 5, burst: true },
  { id: 'kettle', name: 'Electric Kettle', keys: ['electric kettle', 'kettle'], watts: 1500, surge: 1.0, duty: 1.0, hours: 0.5, burst: true },
  { id: 'iron', name: 'Pressing Iron', keys: ['pressing iron', 'iron'], watts: 1200, surge: 1.0, duty: 0.50, hours: 1, burst: true },
  { id: 'microwave', name: 'Microwave Oven', keys: ['microwave'], watts: 1100, surge: 1.2, duty: 1.0, hours: 0.5, burst: true },
  { id: 'pump', name: 'Water Pump (0.5-1HP)', keys: ['water pump', 'pumping machine', 'borehole', 'pump'], watts: 750, surge: 3.2, duty: 1.0, hours: 1.5, burst: true },
  { id: 'washer', name: 'Washing Machine', keys: ['washing machine', 'washer'], watts: 500, surge: 2.2, duty: 0.70, hours: 1.5, burst: true },
  { id: 'blender', name: 'Kitchen Blender', keys: ['blender'], watts: 450, surge: 2.0, duty: 1.0, hours: 0.5, burst: true },
  { id: 'deep_freezer', name: 'Large Deep Freezer', keys: ['deep freezer', 'large freezer'], watts: 320, surge: 3.2, duty: 0.65, hours: 14, burst: false },
  { id: 'chest_freezer', name: 'Medium Chest Freezer', keys: ['chest freezer', 'small freezer', 'freezer'], watts: 220, surge: 3.0, duty: 0.60, hours: 14, burst: false },
  { id: 'desktop', name: 'Desktop Computer', keys: ['desktop', 'computer'], watts: 220, surge: 1.2, duty: 1.0, hours: 8, burst: false },
  { id: 'fridge', name: 'Refrigerator', keys: ['fridge', 'refrigerator'], watts: 150, surge: 2.8, duty: 0.55, hours: 16, burst: false },
  { id: 'tv', name: 'LED / Smart TV', keys: ['smart tv', 'television', 'tv', '43-inch', '50-inch', '55-inch', '65-inch'], watts: 95, surge: 1.1, duty: 1.0, hours: 8, burst: false },
  { id: 'cctv', name: 'CCTV Camera System', keys: ['cctv', 'security camera', 'cameras'], watts: 80, surge: 1.0, duty: 1.0, hours: 24, burst: false },
  { id: 'fan', name: 'Standing / Ceiling Fan', keys: ['standing fan', 'standing fans', 'ceiling fan', 'fan', 'fans'], watts: 65, surge: 1.2, duty: 1.0, hours: 12, burst: false },
  { id: 'laptop', name: 'Laptop', keys: ['laptop', 'laptops', 'macbook'], watts: 65, surge: 1.1, duty: 1.0, hours: 8, burst: false },
  { id: 'sec_light', name: 'Outdoor Security Light', keys: ['security light', 'security lights', 'floodlight', 'flood light'], watts: 50, surge: 1.0, duty: 1.0, hours: 12, burst: false },
  { id: 'router', name: 'Wi-Fi Router / Starlink', keys: ['starlink', 'router', 'wifi', 'wi-fi', 'modem'], watts: 35, surge: 1.0, duty: 1.0, hours: 16, burst: false },
  { id: 'decoder', name: 'DSTV / GOtv Decoder', keys: ['dstv', 'gotv', 'decoder'], watts: 25, surge: 1.0, duty: 1.0, hours: 8, burst: false },
  { id: 'phone', name: 'Phone Charger', keys: ['phone charger', 'phone chargers', 'charger', 'chargers', 'phone', 'phones'], watts: 20, surge: 1.0, duty: 1.0, hours: 4, burst: false },
  { id: 'bulb', name: 'LED Bulb', keys: ['led bulb', 'led bulbs', 'led light', 'led lights', 'bulb', 'bulbs', 'light', 'lights'], watts: 12, surge: 1.0, duty: 1.0, hours: 10, burst: false }
];
const WORDS: Record<string, number> = { one: 1, a: 1, an: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12 };
function getPeakSunHours(cityRaw: string): { city: string; psh: number } {
  const c = (cityRaw || '').trim().toLowerCase();
  if (!c) return { city: 'Lagos (Default)', psh: 4.6 };
  if (/kano|kaduna|maiduguri|sokoto|katsina|bauchi|yola|gombe|zaria/.test(c)) return { city: cityRaw.trim(), psh: 5.8 };
  if (/abuja|fct|jos|ilorin|minna|lokoja|makurdi|lafia/.test(c)) return { city: cityRaw.trim(), psh: 5.4 };
  if (/enugu|owerri|awka|onitsha|aba|umuahia|abakaliki/.test(c)) return { city: cityRaw.trim(), psh: 4.8 };
  if (/port harcourt|ph|warri|benin|uyo|calabar|asaba|yenagoa/.test(c)) return { city: cityRaw.trim(), psh: 4.3 };
  return { city: cityRaw.trim(), psh: 4.6 };
}
export function parseAppliances(text: string): DetectedAppliance[] {
  const clean = text.toLowerCase();
  const hrMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)/);
  const globalHours = hrMatch ? Math.min(24, Math.max(1, parseFloat(hrMatch[1]))) : /overnight|every night/.test(clean) ? 10 : null;
  const clauses = clean.split(/[,;\n+]+|\band\b/);
  const found = new Map<string, DetectedAppliance>();
  for (const rawClause of clauses) {
    const cl = rawClause.trim();
    if (!cl) continue;
    for (const item of APPLIANCE_DB) {
      const matchedKey = item.keys.find(function(k) { return new RegExp('(?:^|\\b)' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|\\b)').test(cl); });
      if (!matchedKey) continue;
      if (item.id === 'fridge' && /freezer/.test(cl)) continue;
      if (item.id === 'ac_1hp' && /1\.5\s*hp|2\s*hp/.test(cl)) continue;
      if (item.id === 'bulb' && /security|flood/.test(cl)) continue;
      const numMatch = cl.match(/(?:^|\b)(\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve)\b/);
      let qty = 1;
      if (numMatch) { const tok = numMatch[1]; const n = WORDS[tok] || parseInt(tok, 10); if (n > 0 && n <= 50 && !/hp|inch/.test(cl.slice(cl.indexOf(tok), cl.indexOf(tok) + tok.length + 7))) qty = n; }
      const hrs = item.burst ? item.hours : (globalHours || item.hours);
      const prev = found.get(item.id);
      const totalQty = (prev ? prev.qty : 0) + qty;
      const dailyWh = Math.round(totalQty * item.watts * item.duty * hrs);
      found.set(item.id, { id: item.id, name: item.name, qty: totalQty, watts: item.watts, surgeMultiplier: item.surge, dutyCycle: item.duty, hoursPerDay: hrs, dailyWh });
      break;
    }
  }
  return Array.from(found.values());
}
const INVERTERS = [
  { kva: 1.5, v: 12 as const, maxW: 1200, price: 265000, label: '1.5kVA / 12V Hybrid Pure Sine Wave Inverter' },
  { kva: 2.5, v: 24 as const, maxW: 2000, price: 395000, label: '2.5kVA / 24V Hybrid MPPT Inverter' },
  { kva: 3.5, v: 24 as const, maxW: 2800, price: 520000, label: '3.5kVA / 24V Hybrid MPPT Inverter' },
  { kva: 5, v: 48 as const, maxW: 4000, price: 790000, label: '5kVA / 48V Hybrid MPPT Inverter' },
  { kva: 6.2, v: 48 as const, maxW: 5000, price: 940000, label: '6.2kVA / 48V Hybrid MPPT Inverter' },
  { kva: 8, v: 48 as const, maxW: 6400, price: 1380000, label: '8kVA / 48V Hybrid MPPT Inverter' },
  { kva: 10, v: 48 as const, maxW: 8000, price: 1720000, label: '10kVA / 48V Hybrid MPPT Inverter' },
  { kva: 12, v: 48 as const, maxW: 9600, price: 2050000, label: '12kVA / 48V Hybrid MPPT Inverter' },
  { kva: 15, v: 48 as const, maxW: 12000, price: 2580000, label: '15kVA / 48V Hybrid MPPT Inverter' },
  { kva: 20, v: 48 as const, maxW: 16000, price: 3450000, label: '20kVA / 48V Three-Phase Hybrid Inverter' }
];
export function calculateSolarPlan(description: string, cityInput = '', customList?: DetectedAppliance[]): SolarCalculationResult {
  const { city, psh } = getPeakSunHours(cityInput);
  const parsed = customList && customList.length ? customList : parseAppliances(description);
  const appliances: DetectedAppliance[] = parsed.length ? parsed : [{ id: 'bulb', name: 'LED Bulb', qty: 4, watts: 12, surgeMultiplier: 1, dutyCycle: 1, hoursPerDay: 10, dailyWh: 480 }, { id: 'fan', name: 'Standing / Ceiling Fan', qty: 2, watts: 65, surgeMultiplier: 1.2, dutyCycle: 1, hoursPerDay: 12, dailyWh: 1560 }, { id: 'tv', name: 'LED / Smart TV', qty: 1, watts: 95, surgeMultiplier: 1.1, dutyCycle: 1, hoursPerDay: 8, dailyWh: 760 }];
  const totalRunningWatts = appliances.reduce(function(s, a) { return s + a.qty * a.watts; }, 0);
  const peakSurgeWatts = Math.round(appliances.reduce(function(s, a) { return s + a.qty * a.watts * a.surgeMultiplier; }, 0));
  const dailyEnergyWh = appliances.reduce(function(s, a) { return s + Math.round(a.qty * a.watts * a.dutyCycle * a.hoursPerDay); }, 0);
  const dailyEnergyKwh = Number((dailyEnergyWh / 1000).toFixed(2));
  const reqContWatts = Math.ceil(totalRunningWatts * 1.25);
  const inv = INVERTERS.find(function(i) { return i.maxW >= reqContWatts && i.maxW * 2 >= peakSurgeWatts; }) || INVERTERS[INVERTERS.length - 1];
  const isCommercialDay = /salon|office|shop|clinic|school/.test(description.toLowerCase());
  const nightShare = isCommercialDay ? 0.50 : 0.72;
  const reqBatteryKwh = (dailyEnergyKwh * nightShare) / (0.85 * 0.92);
  const modKwh = inv.v <= 24 && reqBatteryKwh <= 3.0 ? 2.56 : 5.12;
  const modPrice = modKwh === 2.56 ? 690000 : 1250000;
  const batteryModules = Math.max(1, Math.ceil(reqBatteryKwh / modKwh));
  const batteryKwh = Number((batteryModules * modKwh).toFixed(2));
  const batteryLabel = batteryModules + 'x ' + modKwh + 'kWh (' + inv.v + 'V LiFePO4 Lithium)';
  const panelWatts = 550;
  const panelCount = Math.max(2, Math.ceil(dailyEnergyWh / (psh * 0.78 * panelWatts)));
  const arrayKwp = Number(((panelCount * panelWatts) / 1000).toFixed(2));
  const panelUnit = 168000;
  const installationTotalNGN = inv.kva <= 3.5 ? 165000 : inv.kva <= 6.2 ? 245000 : inv.kva <= 12 ? 360000 : 490000;
  const boq: SolarQuoteLine[] = [
    { item: inv.label, spec: 'Pure Sine Wave + Built-in MPPT Controller', qty: 1, unitPriceNGN: inv.price, totalNGN: inv.price },
    { item: 'LiFePO4 Lithium Battery Bank (' + batteryKwh + 'kWh)', spec: '6,000+ Cycles, 85% DoD, Smart BMS', qty: batteryModules, unitPriceNGN: modPrice, totalNGN: batteryModules * modPrice },
    { item: '550W Monocrystalline Half-Cut Solar Panels', spec: 'Tier-1 Grade A (' + arrayKwp + 'kWp Total Array)', qty: panelCount, unitPriceNGN: panelUnit, totalNGN: panelCount * panelUnit },
    { item: 'Protection Kit, Cables, Rails & NAESCO Installation', spec: 'DC/AC Breakers, SPD Surge Guard, Mounting & Setup', qty: 1, unitPriceNGN: installationTotalNGN, totalNGN: installationTotalNGN }
  ];
  const equipmentTotalNGN = inv.price + batteryModules * modPrice + panelCount * panelUnit;
  const turnkeyTotalNGN = equipmentTotalNGN + installationTotalNGN;
  const backupHoursAvg = Number(((batteryKwh * 1000 * 0.85 * 0.92) / Math.max(150, totalRunningWatts * 0.65)).toFixed(1));
  const monthlyFuelSavingsNGN = Math.round(dailyEnergyKwh * 30 * 520);
  const recommendedKitId = inv.kva <= 3.5 ? 'sol-kit-35kva' : inv.kva <= 6.2 ? 'sol-kit-5kva' : 'sol-kit-10kva';
  const recommendedKitName = inv.kva + 'kVA Hybrid Solar + ' + batteryKwh + 'kWh LiFePO4 + ' + panelCount + 'x 550W Panels';
  const engineeringNotes = [
    'Sized with 25% continuous headroom above ' + totalRunningWatts + 'W running load and ' + peakSurgeWatts + 'W compressor surge.',
    'Battery bank provides ~' + backupHoursAvg + ' hrs autonomous backup at 85% safe Lithium Depth of Discharge.',
    'Solar array (' + arrayKwp + 'kWp) recharges daily demand in ' + psh + ' Peak Sun Hours (' + city + ').'
  ];
  return { city, peakSunHours: psh, totalRunningWatts, peakSurgeWatts, dailyEnergyWh, dailyEnergyKwh, recommendedInverterKva: inv.kva, systemVoltage: inv.v, inverterLabel: inv.label, batteryKwh, batteryModules, batteryLabel, panelWatts, panelCount, arrayKwp, backupHoursAvg, monthlyFuelSavingsNGN, appliances, boq, equipmentTotalNGN, installationTotalNGN, turnkeyTotalNGN, recommendedKitId, recommendedKitName, engineeringNotes };
}
