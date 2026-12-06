import { createRequire } from 'module'; const sharp = createRequire(process.cwd() + '/package.json')('sharp');
// Run from the project folder: node brand/social/linkedin/make-images.mjs
import fs from 'fs';
const B = 'brand/';
const out = B + 'social/linkedin/';
// Logo: the app icon, as the brand kit says for avatars.
await sharp(B + 'icon/png/icon-1024.png').resize(400, 400).png().toFile(out + 'linkedin-logo-400.png');
// Banner at 2x LinkedIn's 1128x191.
const W = 2256, H = 382;
// Repeat the drip at its own proportions (340x64), so the drops keep their round shape.
const dH = 96, dW = Math.round(340 * dH / 64);
const dripTile = await sharp(Buffer.from(fs.readFileSync(B + 'graphics/drip-edge.svg', 'utf8').replace(/width="\d+" height="\d+"/, `width="${dW}" height="${dH}"`))).png().toBuffer();
const drips = []; for (let x = 0; x < W; x += dW) drips.push({ input: dripTile, top: 0, left: x });
const logoSvg = fs.readFileSync(B + 'logo/svg/honey-and-stone-horizontal-dark.svg', 'utf8');
const logoH = 210;
const logo = await sharp(Buffer.from(logoSvg), { density: 600 }).resize({ height: logoH }).png().toBuffer();
const lm = await sharp(logo).metadata();
const bg = { create: { width: W, height: H, channels: 4, background: '#1F1D1B' } };
await sharp(bg).composite([
  ...drips,
  { input: logo, top: Math.round(60 + (H - 60 - logoH) / 2), left: Math.round(W * 0.56 - lm.width / 2) },
]).png().toFile(out + 'linkedin-banner-2256x382.png');
console.log(lm.width, lm.height);
