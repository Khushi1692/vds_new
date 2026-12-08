require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const CATEGORY_MAP = {
  'us-gel-5l': 'Ultrasound',
  'us-gel-250ml': 'Ultrasound',
  'thermasonic-gel-warmer': 'Ultrasound',
  'sony-upp-110hg': 'Ultrasound',
  'us-positioning-pad': 'Ultrasound',
  'uv-probe-disinfector': 'Ultrasound',
  'ultra-med-roll': 'Ultrasound',
  'xray-protective-apron': 'Xray',
  'mri-safe-wheelchair': 'MRI',
  'med-warming-cabinet': 'CT',
  'exam-couch-hilo': 'Furniture',
  'vds-medical-trolley': 'Furniture',
  'exam-gown-regular': 'Consumables',
  'exam-bed-sheet-10': 'Consumables',
  'tisora-toilet-tissue': 'Paper',
  'tisora-facial-tissue': 'Paper',
};

const zd1Stretcher = {
  id: 'zd-1-patient-transfer-stretcher',
  name: 'MR Safe Stretcher',
  sku: 'ZD-1',
  price: 3199,
  priceLabel: '$3,199.00 / Each',
  category: 'MRI',
  tagline: 'Non-magnetic special aviation aluminium alloy frame with smooth hand-cranked scissor lift and 180 kg maximum load capacity.',
  description: 'Constructed from non-magnetic special aviation-grade aluminium alloy so it does not interfere with MRI imaging — lightweight, rustproof, and easy to clean and disinfect with a stable, attractive structure. Cross scissor supports with a manual hand crank provide smooth height adjustment for height-difference docking and transfer across hospital beds, operating tables, and MRI/nuclear magnetic resonance equipment. Features a thick orange soft pad with matching head pad for patient comfort, fold-down metal guardrails on both sides to prevent falls and enhance safety, four universal castors for flexible and effortless movement, an integrated no-assembly frame operable by one person to reduce staff workload, and a 180 kg maximum load capacity.',
  specs: [
    { label: 'Model', value: 'ZD-1', detail: '' },
    { label: 'Main material', value: 'Non-magnetic special aviation alloy', detail: 'High-quality MRI-safe aluminium alloy — lightweight, rustproof & easy to disinfect' },
    { label: 'Maximum load capacity', value: '180 kg', detail: 'Stable, heavy-duty patient transfer construction' },
    { label: 'Expanded dimensions', value: '190 × 55 × 88 cm', detail: '' },
    { label: 'Height adjustment', value: 'Cross scissor supports & hand crank', detail: 'Smooth manual lifting for docking with hospital beds, operating tables & MRI systems' },
    { label: 'Padded surface', value: 'Thick orange soft pad', detail: 'Includes matching head pad & flat/raised adjustable backrest' },
    { label: 'Side guardrails', value: 'Bilateral metal guardrails', detail: 'Fold-down rails on both sides to prevent falls and enhance safety' },
    { label: 'Castors & integrated frame', value: 'Four universal castors', detail: 'Integrated no-assembly frame, effortless movement, operable by one person' },
  ],
  badges: [
    { label: 'Non-Magnetic Aviation Alloy', desc: 'Does not interfere with MRI imaging · Rustproof & easy to disinfect', icon: 'ShieldCheck' },
    { label: '180 kg Max Load Capacity', desc: 'Integrated no-assembly frame · Operable by one person', icon: 'ShieldCheck' }
  ],
  certifications: ['Aluminium Alloy Frame', 'Manual Scissor Lift'],
  stockStatus: 'In Stock',
  bulkOrderAvailable: true,
  image: '/images/products/zd-1-stretcher_main.webp',
  images: [
    '/images/products/zd-1-stretcher_main.webp',
    '/images/products/zd-1-stretcher_alt1.webp',
    '/images/products/zd-1-stretcher_alt2.webp',
    '/images/products/zd-1-stretcher_alt3.webp',
    '/images/products/zd-1-stretcher_alt4.webp'
  ],
  featured: true,
};

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  for (const [id, category] of Object.entries(CATEGORY_MAP)) {
    const res = await Product.findOneAndUpdate(
      { id },
      { $set: { category } },
      { returnDocument: 'after' }
    );
    if (res) {
      console.log(`Updated category: ${res.id} -> ${res.category}`);
    } else {
      console.warn(`Missing product in DB: ${id}`);
    }
  }

  const zd1 = await Product.findOneAndUpdate(
    { id: zd1Stretcher.id },
    { $set: zd1Stretcher },
    { upsert: true, returnDocument: 'after' }
  );
  console.log(`Upserted: ${zd1.id} | ${zd1.name} | Category: ${zd1.category}`);

  const summary = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);
  console.log('Category breakdown in MongoDB:', summary);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
