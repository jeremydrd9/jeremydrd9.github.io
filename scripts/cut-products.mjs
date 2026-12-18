// Détoure les photos produit sur fond blanc pour le haut des pages outils : node scripts/cut-products.mjs
// Le blanc relié au bord devient transparent (remplissage depuis les bords), puis le contour est adouci.
import sharp from 'sharp';
import fs from 'node:fs';
const SRC = 'public/assets/products/', OUT = 'public/assets/products/cut/';
const NAMES = ['avene-cleanance-gel-nettoyant', 'bioderma-sebium-gel-moussant', 'cetaphil-gentle-skin-cleanser', 'drunk-elephant-protini-polypeptide-cream',
  'garnier-pure-active-gel-nettoyant-charbon', 'la-roche-posay-effaclar-gel-moussant-purifiant', 'naturium-niacinamide-serum-12-plus-zinc-2', 'neutrogena-hydro-boost-water-gel',
  'neutrogena-oil-free-acne-wash', 'panoxyl-acne-creamy-wash-bpo-4', 'paulas-choice-skin-perfecting-2-bha-liquid-exfoliant', 'vichy-normaderm-gel-nettoyant-purifiant-intense'];
fs.mkdirSync(OUT, { recursive: true });
for (const n of NAMES) {
  const { data, info: { width: w, height: h } } = await sharp(SRC + n + '.jpg').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const white = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) > 247;
  const mask = Buffer.alloc(w * h, 255), stack = [];
  const push = (x, y) => { const i = y * w + x; if (x >= 0 && y >= 0 && x < w && y < h && mask[i] && white(i)) { mask[i] = 0; stack.push(i); } };
  for (let k = 0; k < w; k++) { push(k, 0); push(k, h - 1); push(0, k); push(w - 1, k); }
  while (stack.length) { const i = stack.pop(), x = i % w, y = (i - x) / w; push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1); }
  // Flou puis courbe : le bord recule d'environ un pixel, sans liseré blanc.
  const alpha = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).blur(1.1).linear(2, -255).toColourspace('b-w').raw().toBuffer();
  const cut = await sharp(data, { raw: { width: w, height: h, channels: 3 } }).joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  const r = await sharp(cut).trim({ threshold: 1 }).resize({ height: 320, width: 300, fit: 'inside' }).webp({ quality: 82 }).toFile(OUT + n + '.webp');
  console.log(n, r.width, r.height, r.size);
}
