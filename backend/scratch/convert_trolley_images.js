const sharp = require('sharp');
const path = require('path');

const SOURCE_DIR = 'C:/Users/LENOVO/.gemini/antigravity/brain/f451bbe9-348c-46d1-a6e6-6d4dd4c3b388/.user_uploaded';
const DEST_DIR = 'F:/vds new/frontend/public/images/products';

const MAPPINGS = [
  ['media_1796741274365_ee189100.jpg', 'vds-medical-trolley_main.webp'],
  ['media_1796741289732_4a356aba.jpg', 'vds-medical-trolley_alt1.webp'],
  ['media_1796741301341_9e41b641.jpg', 'vds-medical-trolley_alt2.webp'],
];

async function run() {
  for (const [src, dest] of MAPPINGS) {
    const outPath = path.join(DEST_DIR, dest);
    await sharp(path.join(SOURCE_DIR, src))
      .webp({ quality: 88 })
      .toFile(outPath);
    console.log('Converted:', dest);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
