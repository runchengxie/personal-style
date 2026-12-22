import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import config from '../astro.config.mjs';

const base = config.base + '/';
const files = readdirSync('dist', { recursive: true });
const pages = new Map();
const links = [];
function visit(node, page, ids) {
  const attrs = Object.fromEntries((node.attrs ?? []).map((a) => [a.name, a.value]));
  if (attrs.id) {
    assert(!ids.has(attrs.id), 'duplicate ID: ' + page + '#' + attrs.id);
    ids.add(attrs.id);
  }
  for (const href of [attrs.href, attrs.src]) {
    if (!href || /^https?:/.test(href)) continue;
    const url = new URL(href, 'https://example.org' + page);
    assert(url.pathname.startsWith(base), page + ' links outside project: ' + href);
    links.push({ page, target: decodeURI(url.pathname), hash: decodeURIComponent(url.hash.slice(1)) });
  }
  for (const child of node.childNodes ?? []) visit(child, page, ids);
}
for (const file of files) {
  assert(!/(^|\/)(private|local|superpowers|AGENTS.md)(\/|$)/i.test(file), file);
  if (!file.endsWith('index.html')) continue;
  const page = base + file.slice(0, -'index.html'.length);
  const html = readFileSync('dist/' + file, 'utf8');
  assert(!html.includes('/home/') && !html.includes('/run/media/'), file);
  const ids = new Set();
  visit(parse(html), page, ids);
  assert(ids.has('main') && ids.has('switch'), page);
  pages.set(page, ids);
}
for (const { page, target, hash } of links) {
  const reason = page + ' -> ' + target + '#' + hash;
  if (target.endsWith('/')) assert(pages.has(target), reason);
  else assert(existsSync('dist/' + target.slice(base.length)), reason);
  if (hash) assert(pages.get(target)?.has(hash), reason);
}
for (const path of pages.keys()) {
  const relative = path.slice(base.length);
  const other = relative.startsWith('zh/') ? relative.slice(3) : 'zh/' + relative;
  assert(pages.has(base + other), path);
}
assert(pages.has(base) && pages.has(base + 'zh/hair/styling-tools/'));
assert(files.includes('pagefind/pagefind.js'));
console.log(pages.size, 'pages and', links.length, 'local links checked');
