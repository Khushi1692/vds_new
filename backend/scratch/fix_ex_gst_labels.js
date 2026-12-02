require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  const updates = [
    { id: 'tisora-facial-tissue', priceLabel: '$54.49 / Box of 50' },
    { id: 'exam-bed-sheet-10', priceLabel: '$158.99 / Box of 100' },
  ];

  for (const u of updates) {
    const res = await Product.findOneAndUpdate(
      { id: u.id },
      { $set: { priceLabel: u.priceLabel } },
      { new: true }
    );
    if (res) {
      console.log(`Updated ${res.id}: ${res.priceLabel}`);
    }
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
