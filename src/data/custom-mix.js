// Gas mixture builder data: the gases a customer can mix, balance gases, cylinders and pricing.
// Edit this file to add a gas or change a price; the builder, cart and checkout read it from here.

// Common industrial calibration gases. `unit` is the default unit shown when the gas is added.
// Concentrations are entered in % vol or ppm only (% LEL was removed on 2026-12-02).
// Grouped as in the 2026-12-02 gas advice; the "Add a gas" list shows these groups (GAS_GROUPS).
// Very toxic / unstable gases (HCN, PH₃, ClO₂, N₂O) are not orderable online: see ON_REQUEST_GASES.
export const GAS_GROUPS = Object.freeze([
  { id: 'toxic', name_en: 'Toxic gases', name_vi: 'Khí độc' },
  { id: 'lel', name_en: 'Combustible / LEL', name_vi: 'Khí cháy / LEL' },
  { id: 'oxygen', name_en: 'Oxygen & CO₂', name_vi: 'Oxy & CO₂' },
  { id: 'voc', name_en: 'VOC / PID', name_vi: 'VOC / PID' },
]);
export const GASES = Object.freeze([
  { id: 'co', formula: 'CO', name_en: 'Carbon monoxide', name_vi: 'Cacbon monoxit', unit: 'ppm', group: 'toxic' },
  { id: 'h2s', formula: 'H₂S', name_en: 'Hydrogen sulfide', name_vi: 'Hydro sunfua', unit: 'ppm', group: 'toxic' },
  { id: 'so2', formula: 'SO₂', name_en: 'Sulfur dioxide', name_vi: 'Lưu huỳnh dioxit', unit: 'ppm', group: 'toxic' },
  { id: 'nh3', formula: 'NH₃', name_en: 'Ammonia', name_vi: 'Amoniac', unit: 'ppm', group: 'toxic' },
  { id: 'cl2', formula: 'Cl₂', name_en: 'Chlorine', name_vi: 'Clo', unit: 'ppm', group: 'toxic' },
  { id: 'no2', formula: 'NO₂', name_en: 'Nitrogen dioxide', name_vi: 'Nitơ dioxit', unit: 'ppm', group: 'toxic' },
  { id: 'no', formula: 'NO', name_en: 'Nitric oxide', name_vi: 'Nitơ monoxit', unit: 'ppm', group: 'toxic' },
  { id: 'ch4', formula: 'CH₄', name_en: 'Methane', name_vi: 'Metan', unit: '%', group: 'lel' },
  { id: 'c3h8', formula: 'C₃H₈', name_en: 'Propane', name_vi: 'Propan', unit: '%', group: 'lel' },
  { id: 'c4h10', formula: 'C₄H₁₀', name_en: 'n-Butane', name_vi: 'n-Butan', unit: '%', group: 'lel' },
  { id: 'ic4h10', formula: 'i-C₄H₁₀', name_en: 'Isobutane', name_vi: 'Isobutan', unit: '%', group: 'lel' },
  { id: 'c2h6', formula: 'C₂H₆', name_en: 'Ethane', name_vi: 'Etan', unit: '%', group: 'lel' },
  { id: 'c5h12', formula: 'C₅H₁₂', name_en: 'Pentane', name_vi: 'Pentan', unit: '%', group: 'lel' },
  { id: 'h2', formula: 'H₂', name_en: 'Hydrogen', name_vi: 'Hydro', unit: 'ppm', group: 'lel' },
  { id: 'o2', formula: 'O₂', name_en: 'Oxygen', name_vi: 'Oxy', unit: '%', group: 'oxygen' },
  { id: 'co2', formula: 'CO₂', name_en: 'Carbon dioxide', name_vi: 'Cacbon dioxit', unit: '%', group: 'oxygen' },
  { id: 'c4h8', formula: 'C₄H₈', name_en: 'Isobutylene (PID)', name_vi: 'Isobutylen (PID)', unit: 'ppm', group: 'voc' },
  { id: 'c6h6', formula: 'C₆H₆', name_en: 'Benzene', name_vi: 'Benzen', unit: 'ppm', group: 'voc' },
  { id: 'c7h8', formula: 'C₇H₈', name_en: 'Toluene', name_vi: 'Toluen', unit: 'ppm', group: 'voc' },
  { id: 'c8h10', formula: 'C₈H₁₀', name_en: 'Xylene', name_vi: 'Xylen', unit: 'ppm', group: 'voc' },
  { id: 'c6h14', formula: 'C₆H₁₄', name_en: 'n-Hexane', name_vi: 'n-Hexan', unit: 'ppm', group: 'voc' },
  { id: 'thf', formula: 'THF', name_en: 'Tetrahydrofuran', name_vi: 'Tetrahydrofuran', unit: '%', group: 'voc' },
  { id: 'octane', formula: 'Octane', name_en: 'n-Octane', name_vi: 'n-Octan', unit: '%', group: 'voc' },
]);
// Shown as "on request — contact sales"; never orderable online (high toxicity / stability checks).
export const ON_REQUEST_GASES = Object.freeze(['HCN', 'PH₃', 'ClO₂', 'N₂O']);

// Balance gas = whatever fills the mixture up to 100%. `gas` links a balance to the same gas in GASES, so it
// cannot be picked as both. 'other' lets the customer type the balance gas they need (BALANCE_OTHER).
export const BALANCE_GASES = Object.freeze([
  { id: 'n2', formula: 'N₂', name_en: 'Nitrogen (N₂)', name_vi: 'Nitơ (N₂)' },
  // Air / zero air: the usual balance for % LEL and PID/VOC gases (2026-12-02 advice).
  { id: 'air', formula: 'Air', formula_vi: 'không khí', name_en: 'Air', name_vi: 'Không khí' },
  { id: 'zero-air', formula: 'Zero air', formula_vi: 'không khí zero', name_en: 'Zero air', name_vi: 'Không khí zero' },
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

// Starter mixtures for common detectors (no catalogue SKU: priced and ordered as custom mixtures).
// ⚠ Typical industry values — sales to confirm (2026-12-02).
export const STARTERS = Object.freeze([
  { id: '4-gas', name_en: '4-gas detector', name_vi: 'Máy đo 4 khí', balance: 'n2',
    components: [{ gas: 'ch4', value: 2.5, unit: '%' }, { gas: 'o2', value: 18, unit: '%' }, { gas: 'co', value: 100, unit: 'ppm' }, { gas: 'h2s', value: 25, unit: 'ppm' }] },
  { id: 'lel', name_en: 'LEL (50% LEL methane)', name_vi: 'LEL (50% LEL metan)', balance: 'air',
    components: [{ gas: 'ch4', value: 2.5, unit: '%' }] },
  { id: 'pid', name_en: 'PID', name_vi: 'PID', balance: 'air',
    components: [{ gas: 'c4h8', value: 100, unit: 'ppm' }] },
]);
