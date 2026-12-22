import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import config from '../astro.config.mjs';

for (const size of [192, 512]) {
  await sharp('public/mark.svg', { density: 500 })
    .resize(size, size, { fit: 'contain', background: '#faf9f3' })
    .flatten({ background: '#faf9f3' })
    .png()
    .toFile('dist/icon-' + size + '.png');
}
const worker = readFileSync('scripts/worker.js', 'utf8');
const hash = createHash('sha256').update(worker);
const files = readdirSync('dist', { recursive: true })
  .filter((file) => file !== 'sw.js' && statSync('dist/' + file).isFile())
  .sort();
const urls = files.map((file) => {
  hash.update(file).update(readFileSync('dist/' + file));
  return config.base + '/' + file.replace(/index\.html$/, '');
});
const key = 'personal-style-v1-' + hash.digest('hex').slice(0, 16);
writeFileSync(
  'dist/sw.js',
  'const key=' + JSON.stringify(key) + ',urls=' + JSON.stringify(urls) + ';\n' + worker,
);
console.log('Offline bundle:', urls.length, 'files');
