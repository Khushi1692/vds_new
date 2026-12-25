export const CATEGORY_SEO_MAP = {
  ultrasound: {
    slug: 'ultrasound',
    categoryName: 'Ultrasound',
    heading: 'Ultrasound Consumables & Equipment',
    lead: 'Ultrasound coupling gels, Sony UPP-110HG thermal paper, gel warmers, positioning pads, UV-C probe disinfectors, and medical rolls supplied across Australia.',
    title: 'Ultrasound Consumables & Equipment Australia | VDS',
    description: 'Buy ultrasound consumables in Australia: 5L & 250ml ultrasound gel, Sony UPP-110HG thermal paper, gel warmers, positioning pads, UV-C probe disinfectors, and medical rolls. Fast Victoria & nationwide delivery.',
  },
  mri: {
    slug: 'mri',
    categoryName: 'MRI',
    heading: 'MRI Equipment',
    lead: 'Non-magnetic MR Safe patient transport equipment — including our MR SAFE non-metal wheelchair (MRI chair) and ZD-1 patient transfer stretcher — for Australian MRI suites.',
    title: 'MRI Equipment Australia — MRI Chair & MR Safe Stretcher | VDS',
    description: 'Shop MR Safe MRI equipment in Australia, including our 100% non-metal MRI chair (wheelchair, 150 kg capacity) and ZD-1 MR Safe stretcher (180 kg capacity). Direct import pricing & Australia-wide supply.',
  },
  furniture: {
    slug: 'furniture',
    categoryName: 'Furniture',
    heading: 'Medical Furniture',
    lead: 'Two-motor electric Hi-Lo examination beds (couches) and SUS304 stainless steel medical trolleys built for Australian imaging centres, hospitals, and clinics.',
    title: 'Medical Furniture Australia — Hi-Lo Beds & Trolleys | VDS',
    description: 'Clinical medical furniture supplied across Australia: electric two-motor Hi-Lo examination couches (beds) and SUS304 stainless steel medical trolleys. Order online or request a bulk quote from VDS.',
  },
  xray: {
    slug: 'xray',
    categoryName: 'Xray',
    heading: 'X-Ray Radiation Protection',
    lead: '0.5 mm Pb equivalent X-ray lead protective aprons and FG01 2.2 mm Pb mobile X-ray lead screens with lead glass viewing windows.',
    title: 'X-Ray Lead Screens & Protective Aprons Australia | VDS',
    description: 'Shop X-ray radiation shielding in Australia: 0.5 mm Pb XL lead protective aprons and FG01 2.2 mm Pb mobile X-ray lead screens with 304 stainless steel exteriors. Supplied by VDS Melbourne.',
  },
  ct: {
    slug: 'ct',
    categoryName: 'CT',
    heading: 'CT & Warming Cabinets',
    lead: 'Hospital-grade stainless steel medical warming cabinets with digital temperature control for blankets, IV fluids, and contrast media.',
    title: 'Medical Warming Cabinets & CT Equipment Australia | VDS',
    description: 'Shop hospital-grade stainless steel medical warming cabinets for CT contrast media, IV fluids, and patient blankets. Bulk clinic discounts available across Victoria and Australia.',
  },
  consumables: {
    slug: 'consumables',
    categoryName: 'Consumables',
    heading: 'Disposable Clinical Consumables',
    lead: 'Single-use, fluid-resistant non-woven examination bedsheets and breathable disposable patient gowns supplied by the carton.',
    title: 'Disposable Medical Consumables Australia | VDS',
    description: 'Order bulk disposable examination bedsheets (Box of 200) and patient gowns (Carton of 100) for Australian hospitals, radiology rooms, and GP clinics. Fast dispatch from VDS Melbourne.',
  },
  paper: {
    slug: 'paper',
    categoryName: 'Paper',
    heading: 'Clinical Paper Supplies',
    lead: 'Hypoallergenic 2-ply facial tissues and rapid-disintegration facility toilet tissue paper engineered for healthcare clinics.',
    title: 'Clinical & Medical Paper Supplies Australia | VDS',
    description: 'Bulk Tisora 2-ply facial tissues (Box of 50) and healthcare-grade toilet tissue paper (Box of 48 rolls) supplied Australia-wide by Victoria Diagnostic Supplies.',
  },
};

export function getCategorySlugByName(categoryName) {
  if (!categoryName) return null;
  const key = categoryName.toLowerCase();
  const match = Object.values(CATEGORY_SEO_MAP).find(
    (entry) => entry.categoryName.toLowerCase() === key || entry.slug === key
  );
  return match ? match.slug : null;
}

export function getCategoryConfigBySlug(slug) {
  if (!slug) return null;
  return CATEGORY_SEO_MAP[slug.toLowerCase()] || null;
}
