require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  const trolley = await Product.findOneAndUpdate(
    { id: 'vds-medical-trolley' },
    { $set: { price: 499, priceLabel: '$499.00 / Each' } },
    { returnDocument: 'after' }
  );
  console.log('Updated trolley:', trolley?.id, trolley?.price, trolley?.priceLabel);

  const bedsheet = await Product.findOneAndUpdate(
    { id: 'exam-bed-sheet-10' },
    {
      $set: {
        price: 158.99,
        priceLabel: '$158.99 / Box of 200',
        tagline: '240 × 70 cm · Non-Woven · Dark Blue · Box of 200 (20 × 10 Pack)',
        description: 'Ensure maximum hygiene and safety for every patient visit with these premium disposable bedsheets designed for examination couches, stretchers, and beds. These single, non-fitted sheets provide an essential protective barrier between your patient and the clinical furniture, significantly reducing the risk of cross-contamination. Constructed from a durable, dark blue non-woven fabric, they offer excellent fluid resistance and structural integrity without compromising on softness. The generously sized 240 × 70 cm sheets are easy to deploy and dispose of, making room turnovers swift and efficient. This convenient box of 200 (20 packs × 10 bedsheets) is an indispensable asset for fast-paced medical practices, hospitals, and allied health clinics seeking high standards of infection control.',
        specs: [
          { label: 'Dimensions', value: '240 × 70 cm', detail: '' },
          { label: 'Material', value: 'Non-Woven', detail: '' },
          { label: 'Color', value: 'Dark Blue', detail: '' },
          { label: 'Pack Size', value: 'Box of 200 (20 × 10 Pack)', detail: '' },
        ],
      },
    },
    { returnDocument: 'after' }
  );
  console.log('Updated bedsheet:', bedsheet?.id, bedsheet?.price, bedsheet?.priceLabel);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
