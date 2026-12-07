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
  'exam-gown-regular': 'Consumables',
  'exam-bed-sheet-10': 'Consumables',
  'tisora-toilet-tissue': 'Paper',
  'tisora-facial-tissue': 'Paper',
};

const zd1Stretcher = {
  id: 'zd-1-patient-transfer-stretcher',
  name: 'ZD-1 Patient Transfer Stretcher',
  sku: 'ZD-1',
  price: 0,
  priceLabel: 'Price on request',
  category: 'MRI',
  tagline: 'Aluminium alloy frame stretcher with hand-cranked scissor lift and four swivel castors.',
  description: 'The ZD-1 pairs an aluminium alloy frame with a hand-cranked scissor lift. The crank raises or lowers the padded deck to align it with the receiving surface. Four swivel castors let staff guide the stretcher into position. Key features include an adjustable backrest that can lie flat or be raised for positioning, an orange mattress and matching head pad covering the patient deck, and metal side rails on both sides that fold down for side access.',
  specs: [
    { label: 'Model', value: 'ZD-1', detail: '' },
    { label: 'Frame material', value: 'Aluminium alloy', detail: 'Hand-cranked scissor lift' },
    { label: 'Expanded dimensions', value: '190 × 55 × 88 cm', detail: '' },
    { label: 'Country of origin', value: 'China', detail: '' },
    { label: 'Adjustable backrest', value: 'Flat or raised', detail: 'Can lie flat or be raised for positioning' },
    { label: 'Padded surface', value: 'Orange mattress & head pad', detail: 'Cover the patient deck' },
    { label: 'Side rails', value: 'Fold-down metal rails', detail: 'Metal rails on both sides of the deck' },
    { label: 'Castors', value: 'Four swivel castors', detail: 'Let staff guide the stretcher into position' },
    { label: 'Pack quantity', value: '1 stretcher per carton', detail: 'Shipping specification' },
    { label: 'Carton dimensions', value: '200 × 64 × 40 cm', detail: '0.512 m3 carton volume' },
    { label: 'Gross packed weight', value: '37 kg', detail: 'Shipping specification' },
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
