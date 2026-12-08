require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const trolleyProduct = {
  id: 'vds-medical-trolley',
  name: 'VDS Medical Trolley',
  sku: 'VDS-MT-304',
  price: 0,
  priceLabel: 'Price on request',
  category: 'Furniture',
  heroQuote: 'Precision engineered. Clinically focused. Built to last.',
  tagline: 'SUS304 stainless steel clinical trolley with dual 98%-extension drawers, hygienic U-shaped interiors and 75 mm castors.',
  description: 'Designed for everyday clinical workflows, the VDS Medical Trolley combines SUS304 stainless steel construction, intelligent storage and convenient mobility. Smooth edges and seamless drawer interiors support ease of cleaning and everyday organisation. Ideal for diagnostic imaging centres, hospitals, general practices, treatment and procedure rooms, allied health clinics and specialist medical facilities.',
  specs: [
    { label: 'Overall dimensions (L × W × H)', value: '800 × 480 × 920 mm', detail: '' },
    { label: 'Material', value: 'SUS304 stainless steel', detail: '' },
    { label: 'Panel thickness', value: '0.8 mm', detail: '' },
    { label: 'Surface finish', value: 'Sandblasted brushed stainless steel', detail: '' },
    { label: 'Frame tubing', value: 'Ø25 × 0.8 mm', detail: 'Triple-layer shelf and frame reinforcement' },
    { label: 'Shelves / drawers', value: '2 / 2', detail: 'Upper & lower shelves with 3-sided protective railings' },
    { label: 'Drawer dimensions (L × H × D)', value: '388 × 120 × 360 mm', detail: 'Integrated U-shaped cores with no internal weld marks' },
    { label: 'Drawer extension', value: 'Up to 98%', detail: '' },
    { label: 'Slide mechanism', value: '14-inch, three-stage ball-bearing', detail: '' },
    { label: 'Castor diameter', value: '75 mm', detail: 'Quiet-rolling clinical castors' },
    { label: 'Brakes', value: '2 lockable castors', detail: '' },
  ],
  badges: [
    { label: 'SUS304 Stainless Steel', desc: '0.8 mm sandblasted brushed panels · Seamless U-shaped drawers', icon: 'ShieldCheck' },
    { label: '75 mm Quiet Castors', desc: '2 lockable brakes · Triple-layer reinforced clinical frame', icon: 'ShieldCheck' }
  ],
  certifications: ['SUS304 Stainless Steel', '0.8 mm Brushed Panels', 'Dual 3-Stage Drawers'],
  stockStatus: 'In Stock',
  bulkOrderAvailable: true,
  image: '/images/products/vds-medical-trolley_main.webp',
  images: [
    '/images/products/vds-medical-trolley_main.webp',
    '/images/products/vds-medical-trolley_alt1.webp',
    '/images/products/vds-medical-trolley_alt2.webp'
  ],
  featured: true,
};

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const res = await Product.findOneAndUpdate(
    { id: trolleyProduct.id },
    { $set: trolleyProduct },
    { upsert: true, returnDocument: 'after' }
  );
  console.log(`Upserted: ${res.id} | ${res.name} | Category: ${res.category}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
