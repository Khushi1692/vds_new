require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const mobileXrayLeadScreen = {
  id: 'mobile-xray-lead-screen',
  name: 'Mobile X-Ray Lead Screen',
  sku: 'FG01',
  price: 0,
  priceLabel: 'Price on request (quote)',
  category: 'Xray',
  heroQuote: 'Engineered for protection. Designed for flexibility.',
  tagline: 'Single-panel 2.2 mm Pb mobile radiation shield with 304 stainless steel exterior, integrated lead glass window and swivel castors.',
  description: 'The VDS FG01 Mobile X-Ray Lead Screen is designed to provide radiation shielding for healthcare professionals in diagnostic imaging environments. Its 304 stainless steel exterior and 99.99% pure internal lead sheet combine durability with practical mobility, while the integrated 300 × 300 mm lead glass viewing window allows staff to maintain visual contact with patients while positioned behind the barrier. Suitable for diagnostic imaging centres, hospital radiology departments, X-ray examination rooms and specialist healthcare facilities. Custom panel dimensions, viewing window sizes and lead equivalence are available on request.',
  specs: [
    { label: 'Model', value: 'FG01', detail: '' },
    { label: 'Configuration', value: 'Single-panel mobile screen', detail: '' },
    { label: 'Panel width × height', value: '600 × 1,920 mm', detail: 'Panel measurements exclude the castors' },
    { label: 'Panel lead equivalence', value: '2.2 mm Pb', detail: 'Custom lead equivalence available on request' },
    { label: 'Viewing window', value: '300 × 300 mm', detail: 'Integrated lead glass viewing window' },
    { label: 'Lead glass thickness', value: '10 mm', detail: '' },
    { label: 'Exterior material', value: '304 stainless steel', detail: 'Smooth, easy-to-clean exterior' },
    { label: 'Internal shielding', value: '99.99% pure lead', detail: 'Internal lead sheet' },
    { label: 'Mobility', value: 'Quiet-running swivel castors', detail: '' },
    { label: 'Braking system', value: 'Two wheel brakes', detail: '' },
  ],
  badges: [
    { label: '2.2 mm Pb Shielding', desc: '99.99% pure internal lead · 304 stainless steel exterior', icon: 'ShieldCheck' },
    { label: 'Integrated Lead Glass Window', desc: '300 × 300 mm viewing window · Custom sizes available', icon: 'ShieldCheck' }
  ],
  certifications: ['2.2 mm Pb Shielding', '304 Stainless Steel', 'ISO 9001 / ISO 13485'],
  stockStatus: 'In Stock',
  bulkOrderAvailable: true,
  image: '/images/products/mobile-xray-lead-screen_main.webp',
  images: [
    '/images/products/mobile-xray-lead-screen_main.webp',
    '/images/products/mobile-xray-lead-screen_alt1.webp'
  ],
  featured: true,
};

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const res = await Product.findOneAndUpdate(
    { id: mobileXrayLeadScreen.id },
    { $set: mobileXrayLeadScreen },
    { upsert: true, returnDocument: 'after' }
  );
  console.log(`Upserted: ${res.id} | ${res.name} | Category: ${res.category}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
