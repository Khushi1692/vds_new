require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  const res = await Product.findOneAndUpdate(
    { id: 'us-gel-5l' },
    {
      $set: {
        price: 191.00,
        priceLabel: '$191.00 / Box of 4',
        tagline: 'Acoustically correct, hypoallergenic ultrasound gel — Box of 4 × 5L containers.',
        description: 'Our premium 5-Litre Ultrasound Gel (Box of 4) is a highly formulated, acoustically correct contact medium designed to deliver spectacularly clear, optimal imaging performance across the broad spectrum of frequencies used in modern medical ultrasound. Supplied as a carton of 4 × 5L containers, this meticulously crafted, high-viscosity gel features absolutely no artificial fragrances or added colours, which ensures unobstructed visibility for the sonographer while drastically reducing the risk of skin irritation for highly sensitive patients. It is thoroughly hypoallergenic, entirely water-soluble, and remarkably easy to clean, guaranteeing that it will never stubbornly stain patient clothing or inflict costly damage upon sensitive ultrasound transducer arrays. Manufactured completely free from formaldehyde and parabens, it is safely bacteriostatic and profoundly non-irritating, actively minimizing harmful bacterial growth. Suitable for repeated, high-volume use in busy diagnostic centres, it is the ultimate, economical choice for prioritizing flawless imaging and total patient safety.',
        specs: [
          { label: 'Volume', value: '5L per container', detail: '' },
          { label: 'Pack Size', value: 'Box of 4', detail: '4 × 5L bulk containers' },
          { label: 'Attributes', value: 'No Fragrance, No Color', detail: 'Hypoallergenic' },
          { label: 'Properties', value: 'Water Soluble', detail: "Easy to clean, won't stain" },
          { label: 'Safety', value: 'No Formaldehyde, Paraben-Free', detail: '' },
        ],
      }
    },
    { returnDocument: 'after' }
  );

  console.log('Updated us-gel-5l:', res.id, '|', res.price, '|', res.priceLabel);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
