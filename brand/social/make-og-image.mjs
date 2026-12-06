// Link-preview image (LinkedIn, WhatsApp, Facebook…): public/brand/og-image.png, 1200 x 627.
// The logo is centred and small enough to survive square and wide crops.
// Run from the project folder: node brand/social/make-og-image.mjs
import { createRequire } from 'module';
import fs from 'fs';
const sharp = createRequire(process.cwd() + '/package.json')('sharp');
const B = 'brand/';
const W = 1200, H = 627;
const dH = 64, dW = Math.round(340 * dH / 64);
const dripTile = await sharp(Buffer.from(fs.readFileSync(B + 'graphics/drip-edge.svg', 'utf8').replace(/width="\d+" height="\d+"/, `width="${dW}" height="${dH}"`))).png().toBuffer();
const drips = []; for (let x = 0; x < W; x += dW) drips.push({ input: dripTile, top: 0, left: x });
const logoH = 330;
const logo = await sharp(fs.readFileSync(B + 'logo/svg/honey-and-stone-stacked-dark.svg'), { density: 600 }).resize({ height: logoH }).png().toBuffer();
const lm = await sharp(logo).metadata();
await sharp({ create: { width: W, height: H, channels: 4, background: '#1F1D1B' } })
  .composite([...drips, { input: logo, top: Math.round(40 + (H - 40 - logoH) / 2), left: Math.round((W - lm.width) / 2) }])
  .png().toFile('public/brand/og-image.png');
console.log(lm.width, lm.height);
