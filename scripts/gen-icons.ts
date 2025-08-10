import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sizes = [72,96,128,144,152,192,384,512];
const maskableSizes = [192,512];

const base = path.join(process.cwd(), 'public', 'icon-base.png');
const outDir = path.join(process.cwd(), 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

async function run() {
  if (!fs.existsSync(base)) throw new Error('public/icon-base.png not found');
  for (const s of sizes) {
    await sharp(base).resize(s, s).png().toFile(path.join(outDir, `icon-${s}.png`));
  }
  for (const s of maskableSizes) {
    await sharp(base).resize(s, s).png().toFile(path.join(outDir, `maskable-${s}.png`));
  }
  const manifestPath = path.join(process.cwd(), 'public', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath,'utf-8'));
  manifest.icons = [
    { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ];
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log('Icons generated and manifest updated.');
}
run().catch(e => { console.error(e); process.exit(1); });
