const categories = [
  {
    id: 'Ultrasound',
    code: 'CAT-01',
    name: 'Ultrasound',
    description: 'Gels, gel warmer, thermal paper, positioning pad, probe disinfector & medical roll.',
    longDescription: 'Ultrasound coupling gels, thermasonic gel warmers, Sony thermal print media, positioning pads, UV-C probe disinfectors and ultra medical rolls.',
    icon: 'Activity',
    productCount: 7,
  },
  {
    id: 'Xray',
    code: 'CAT-02',
    name: 'Xray',
    description: 'X-ray lead protective gowns and mobile X-ray lead screens.',
    longDescription: 'High-protection 0.5 mm Pb lead aprons and 2.2 mm Pb mobile X-ray lead screens for diagnostic radiology rooms.',
    icon: 'ShieldAlert',
    productCount: 2,
  },
  {
    id: 'MRI',
    code: 'CAT-03',
    name: 'MRI',
    description: 'MR Safe Wheelchair and MR Safe Stretcher.',
    longDescription: 'Patient transport and transfer equipment for MRI suites and hospital radiology departments.',
    icon: 'Move',
    productCount: 2,
  },
  {
    id: 'CT',
    code: 'CAT-04',
    name: 'CT',
    description: 'Medical warming cabinets for contrast media, fluids and blankets.',
    longDescription: 'Hospital-grade stainless steel medical warming cabinets for CT contrast, IV fluids and patient blankets.',
    icon: 'Radio',
    productCount: 1,
  },
  {
    id: 'Furniture',
    code: 'CAT-05',
    name: 'Furniture',
    description: 'Motorised hi-lo clinical examination couches & SUS304 medical trolleys.',
    longDescription: 'Two-motor electric hi-lo examination couches and SUS304 stainless steel medical trolleys engineered for clinical ergonomics and daily sanitation.',
    icon: 'Briefcase',
    productCount: 2,
  },
  {
    id: 'Consumables',
    code: 'CAT-06',
    name: 'Consumables',
    description: 'Disposable patient gowns and examination bedsheets.',
    longDescription: 'Single-use fluid-resistant non-woven examination bedsheets and breathable protective patient gowns.',
    icon: 'ShieldAlert',
    productCount: 2,
  },
  {
    id: 'Paper',
    code: 'CAT-07',
    name: 'Paper',
    description: 'Clinical tissue paper and ultra-soft facial tissues.',
    longDescription: 'Hypoallergenic 2-ply facial tissues and facility-grade toilet tissue paper for healthcare clinics.',
    icon: 'Briefcase',
    productCount: 2,
  },
];

export default categories;

export const getCategoryById = (id) => categories.find((c) => c.id === id);
