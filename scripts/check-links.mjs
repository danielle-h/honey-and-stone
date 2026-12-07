// Checks the built site (dist/) before going live: every internal link, image, script and iframe
// in the built pages points to something that exists, including #anchors on the same site.
// Run after `npm run build`:  npm run check-links
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'honey-and-stone.com';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

// How GitHub Pages resolves an address to a file.
function resolve(path) {
  const p = decodeURIComponent(path.split('#')[0].split('?')[0]);
  const f = join(dist, p);
  if (p.endsWith('/')) return existsSync(join(f, 'index.html')) ? join(f, 'index.html') : null;
  if (existsSync(f) && statSync(f).isFile()) return f;
  if (existsSync(f) && statSync(f).isDirectory() && existsSync(join(f, 'index.html'))) return join(f, 'index.html');
  if (existsSync(f + '.html')) return f + '.html';
  return null;
}

const ids = new Map();
function idsOf(file) {
  if (!ids.has(file)) {
    const html = readFileSync(file, 'utf8');
    ids.set(file, new Set([...html.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1])));
  }
  return ids.get(file);
}

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== '_astro') yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}

const problems = [];
let links = 0;
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
  const pagePath = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  for (const m of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/g)) {
    const u = m[1].replace(/&amp;/g, '&').replace(/&#x26;/gi, '&').replace(/&#38;/g, '&');
    if (/^(mailto:|tel:|javascript:|data:)/.test(u)) continue;
    let url;
    try { url = new URL(u, `https://${site}${pagePath}`); } catch { continue; }
    if (url.host !== site) continue;
    links++;
    const target = resolve(url.pathname);
    if (!target) { problems.push(`BROKEN ${u}  (in ${pagePath})`); continue; }
    if (url.hash && extname(target) === '.html' && !idsOf(target).has(decodeURIComponent(url.hash.slice(1)))) {
      problems.push(`BROKEN anchor ${u}  (in ${pagePath})`);
    }
  }
}

console.log(`${links} internal links checked.`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n` + [...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log('All good.');
