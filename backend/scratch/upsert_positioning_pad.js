require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const positioningPad = {
  id: 'us-positioning-pad',
  name: 'VDS Ultrasound Positioning Pad',
  sku: 'VDS-USP-01',
  price: 0,
  priceLabel: 'Price on request',
  category: 'Medical Imaging Consumables',
  tagline: 'Practical positioning support for pelvic and transvaginal ultrasound examinations.',
  description: 'The VDS Ultrasound Positioning Pad features a sloped wedge design with a central U-shaped cut-out to support patient positioning during ultrasound examinations. Suitable for use on examination couches, including non-tilting models, it provides a practical positioning accessory for diagnostic imaging centres and clinical settings. Its easy-clean fabric, water-repellent zip and anti-slip properties support everyday clinical use. Care: Follow the manufacturer’s instructions for cleaning, disinfection and compatible cleaning products. Contact Victoria Diagnostic Supplies for pricing and availability.',
  specs: [
    { label: 'Overall dimensions', value: '150 × 550 × 500 mm', detail: '' },
    { label: 'Colour', value: 'Blue', detail: '' },
    { label: 'Design', value: 'Sloped wedge', detail: 'Central U-shaped cut-out' },
    { label: 'Intended application', value: 'Pelvic & transvaginal ultrasound', detail: 'Suitable for examination couches including non-tilting models' },
    { label: 'Breathable fabric', value: 'Yes', detail: 'A breathable covering for patient contact' },
    { label: 'Antibacterial fabric', value: 'Yes', detail: 'Incorporates antibacterial material properties' },
    { label: 'Waterproof covering', value: 'Yes', detail: 'Helps protect the pad against spills and moisture' },
    { label: 'Water-repellent zip', value: 'Yes', detail: 'Provides additional moisture resistance around the closure' },
    { label: 'Easy to clean', value: 'Wipe-clean surface', detail: 'For routine maintenance' },
    { label: 'Anti-slip fabric', value: 'Yes', detail: 'Helps reduce movement against the examination couch' },
    { label: 'Care', value: 'Manufacturer instructions', detail: 'Follow manufacturer’s instructions for cleaning, disinfection and compatible cleaning products' },
  ],
  certifications: ['Antibacterial', 'Waterproof', 'Anti-Slip'],
  stockStatus: 'In Stock',
  bulkOrderAvailable: true,
  image: '/images/products/us-positioning-pad_main.webp',
  images: [
    '/images/products/us-positioning-pad_main.webp',
    '/images/products/us-positioning-pad_alt1.webp',
    '/images/products/us-positioning-pad_alt2.webp'
  ],
  featured: true,
};

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const res = await Product.findOneAndUpdate(
    { id: positioningPad.id },
    { $set: positioningPad },
    { upsert: true, new: true }
  );
  console.log('Upserted product:', res.id, '|', res.name, '| Category:', res.category);
  const count = await Product.countDocuments({ category: 'Medical Imaging Consumables' });
  console.log('Medical Imaging Consumables count:', count);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Upsert failed:', err);
  process.exit(1);
});
