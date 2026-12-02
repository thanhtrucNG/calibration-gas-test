// Gas mixture builder data: the gases a customer can mix, balance gases, cylinders and pricing.
// Edit this file to add a gas or change a price; the builder, cart and checkout read it from here.

// Common industrial calibration gases. `unit` is the default unit shown when the gas is added.
// Concentrations are entered in % vol or ppm only (% LEL was removed on 2026-12-02).
export const GASES = Object.freeze([
  { id: 'o2', formula: 'O₂', name_en: 'Oxygen', name_vi: 'Oxy', unit: '%' },
  { id: 'co', formula: 'CO', name_en: 'Carbon monoxide', name_vi: 'Cacbon monoxit', unit: 'ppm' },
  { id: 'co2', formula: 'CO₂', name_en: 'Carbon dioxide', name_vi: 'Cacbon dioxit', unit: '%' },
  { id: 'h2s', formula: 'H₂S', name_en: 'Hydrogen sulfide', name_vi: 'Hydro sunfua', unit: 'ppm' },
  { id: 'ch4', formula: 'CH₄', name_en: 'Methane', name_vi: 'Metan', unit: '%' },
  { id: 'c3h8', formula: 'C₃H₈', name_en: 'Propane', name_vi: 'Propan', unit: '%' },
  { id: 'ic4h10', formula: 'i-C₄H₁₀', name_en: 'Isobutane', name_vi: 'Isobutan', unit: '%' },
  { id: 'c5h12', formula: 'C₅H₁₂', name_en: 'Pentane', name_vi: 'Pentan', unit: '%' },
  { id: 'h2', formula: 'H₂', name_en: 'Hydrogen', name_vi: 'Hydro', unit: 'ppm' },
  { id: 'so2', formula: 'SO₂', name_en: 'Sulfur dioxide', name_vi: 'Lưu huỳnh dioxit', unit: 'ppm' },
  { id: 'no', formula: 'NO', name_en: 'Nitric oxide', name_vi: 'Nitơ monoxit', unit: 'ppm' },
  { id: 'no2', formula: 'NO₂', name_en: 'Nitrogen dioxide', name_vi: 'Nitơ dioxit', unit: 'ppm' },
  { id: 'nh3', formula: 'NH₃', name_en: 'Ammonia', name_vi: 'Amoniac', unit: 'ppm' },
  { id: 'cl2', formula: 'Cl₂', name_en: 'Chlorine', name_vi: 'Clo', unit: 'ppm' },
  { id: 'hcn', formula: 'HCN', name_en: 'Hydrogen cyanide', name_vi: 'Hydro xyanua', unit: 'ppm' },
  { id: 'c4h8', formula: 'C₄H₈', name_en: 'Isobutylene (PID)', name_vi: 'Isobutylen (PID)', unit: 'ppm' },
  { id: 'thf', formula: 'THF', name_en: 'Tetrahydrofuran', name_vi: 'Tetrahydrofuran', unit: '%' },
  { id: 'octane', formula: 'Octane', name_en: 'n-Octane', name_vi: 'n-Octan', unit: '%' },
]);

// Balance gas = whatever fills the mixture up to 100%. `gas` links a balance to the same gas in GASES, so it
// cannot be picked as both. 'other' lets the customer type the balance gas they need (BALANCE_OTHER).
export const BALANCE_GASES = Object.freeze([
  { id: 'n2', formula: 'N₂', name_en: 'Nitrogen (N₂)', name_vi: 'Nitơ (N₂)' },
  { id: 'ar', formula: 'Ar', name_en: 'Argon (Ar)', name_vi: 'Argon (Ar)' },
  { id: 'he', formula: 'He', name_en: 'Helium (He)', name_vi: 'Heli (He)' },
  { id: 'h2', formula: 'H₂', name_en: 'Hydrogen (H₂)', name_vi: 'Hydro (H₂)', gas: 'h2' },
]);
export const BALANCE_OTHER = 'other';
export const BALANCE_TEXT_MAX = 60;

// Every cylinder is refillable. `size` matches products.json `dimensions_display`.
// Every size comes in carbon steel and aluminium; the material is not selectable for now (2026-12-02).
export const CYLINDERS = Object.freeze([
  { size: '3 L', name_en: '3 L cylinder', name_vi: 'bình 3 L', material_en: 'Carbon steel or aluminium', material_vi: 'Thép carbon hoặc nhôm' },
  { size: '8 L', name_en: '8 L cylinder', name_vi: 'bình 8 L', material_en: 'Carbon steel or aluminium', material_vi: 'Thép carbon hoặc nhôm' },
  { size: '10 L', name_en: '10 L cylinder', name_vi: 'bình 10 L', material_en: 'Carbon steel or aluminium', material_vi: 'Thép carbon hoặc nhôm' },
]);

export const MAX_GASES = 10;

// Custom mixture LIST price (VND) = cylinder price + one price per gas in the mixture; the site then shows it
// −10% like every product (lib/pricing.js). USD list = VND ÷ USD_RATE_VND, rounded to whole dollars.
// ⚠ PLACEHOLDERS (2026-12-02): the business will supply the real prices. They were chosen so a standard
// mixture rebuilt by hand costs the same as its catalogue SKU (8 L 5-gas 29.4M · 3 L 2-gas 56M · 10 L 2-gas 49M).
export const CUSTOM_PRICING = Object.freeze({
  confirmed: false,
  cylinderVND: Object.freeze({ '3 L': 50_000_000, '8 L': 14_400_000, '10 L': 43_000_000 }),
  gasVND: Object.freeze(Object.fromEntries(GASES.map(gas => [gas.id, 3_000_000]))),
  USD_RATE_VND: 26_000,
});

// The 5 catalogue mixtures, offered as "start from a standard mixture". Keys are product_family_id in
// families.json. Ordered unchanged in one of their catalogue sizes, a preset is that SKU with its own price.
export const PRESETS = Object.freeze({
  'CG-thf-0.5-oct-0.05': [{ gas: 'thf', value: 0.5, unit: '%' }, { gas: 'octane', value: 0.05, unit: '%' }],
  'CG-thf-1.0-oct-0.1': [{ gas: 'thf', value: 1.0, unit: '%' }, { gas: 'octane', value: 0.1, unit: '%' }],
  'CG-thf-1.5-oct-0.15': [{ gas: 'thf', value: 1.5, unit: '%' }, { gas: 'octane', value: 0.15, unit: '%' }],
  'CG-mg-o2-18': [{ gas: 'o2', value: 18, unit: '%' }, { gas: 'co', value: 100, unit: 'ppm' }, { gas: 'h2s', value: 25, unit: 'ppm' }, { gas: 'ch4', value: 2.5, unit: '%' }, { gas: 'co2', value: 2500, unit: 'ppm' }],
  'CG-mg-o2-20.9': [{ gas: 'o2', value: 20.9, unit: '%' }, { gas: 'co', value: 500, unit: 'ppm' }, { gas: 'h2s', value: 50, unit: 'ppm' }, { gas: 'ch4', value: 3, unit: '%' }, { gas: 'co2', value: 2.5, unit: '%' }],
});
