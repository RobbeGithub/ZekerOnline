// Writes public/THIRD-PARTY-NOTICES.txt from the licence files of the packages that end up in the app.
// Runs before every build, so the notices always match what is shipped.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const PACKAGES = [
  ['preact', 'Preact'],
  ['uqr', 'uqr (QR codes)'],
  ['@fontsource/atkinson-hyperlegible', 'Atkinson Hyperlegible (font)'],
  ['workbox-window', 'Workbox (offline support; also workbox-core, workbox-precaching, workbox-routing, workbox-strategies)'],
];

const parts = [
  'De Huisbewaarder uses these open-source components. Their licences require these notices to accompany the app.',
  '',
];
for (const [pkg, name] of PACKAGES) {
  const dir = `node_modules/${pkg}`;
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt'].map((f) => `${dir}/${f}`).find(existsSync);
  if (!file) throw new Error(`No licence file found for ${pkg}`);
  const meta = JSON.parse(readFileSync(`${dir}/package.json`, 'utf8'));
  parts.push('='.repeat(72), `${name}: ${pkg} ${meta.version} (${meta.license})`, '='.repeat(72), readFileSync(file, 'utf8').trim(), '');
}
writeFileSync('public/THIRD-PARTY-NOTICES.txt', parts.join('\n'));
console.log('notices: public/THIRD-PARTY-NOTICES.txt');
