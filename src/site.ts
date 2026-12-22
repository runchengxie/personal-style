export {};
const menu = document.querySelector<HTMLButtonElement>('#menu')!;
const nav = document.querySelector('nav')!;
menu.onclick = () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
const dialog = document.querySelector('dialog')!;
const input = document.querySelector<HTMLInputElement>('#query')!;
const status = document.querySelector<HTMLElement>('#status')!;
const hint = status.textContent;
const results = document.querySelector('#results')!;
const base = document.body.dataset.base!;
const home = document.body.dataset.home!;
document.querySelector<HTMLButtonElement>('#search')!.onclick = () => {
  dialog.showModal();
  input.focus();
};
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) menu.click();
});
type Index = {
  options(options: { baseUrl: string }): Promise<void>;
  search(
    query: string,
  ): Promise<{ results: { data(): Promise<{ url: string; meta: { title: string } }> }[] }>;
};
async function loadIndex() {
  const path = base + 'pagefind/pagefind.js';
  const index: Index = await import(/* @vite-ignore */ path);
  await index.options({ baseUrl: base });
  return index;
}
let index: Promise<Index> | undefined;
let version = 0;
input.oninput = async () => {
  const current = ++version;
  const query = input.value.trim();
  results.replaceChildren();
  status.textContent = query ? '…' : hint;
  if (!query) return;
  try {
    const engine = await (index ??= loadIndex());
    const response = await engine.search(query);
    const hits = await Promise.all(response.results.map((r) => r.data()));
    if (current !== version) return;
    const seen = new Set<string>();
    for (const hit of hits) {
      const path = new URL(hit.url, location.href).pathname.slice(base.length).replace(/^zh\//, '');
      if (seen.has(path)) continue;
      seen.add(path);
      const a = document.createElement('a');
      a.href = home + path;
      a.textContent = hit.meta.title;
      results.append(a);
    }
    status.textContent = hits.length ? '' : status.dataset.empty!;
  } catch {
    index = undefined;
    if (current === version) status.textContent = status.dataset.error!;
  }
};
const toc = document.querySelector('aside details');
if (matchMedia('(max-width:720px)').matches) toc?.removeAttribute('open');

const theme = document.querySelector<HTMLSelectElement>('#theme')!;
const key = 'personal-style.theme';
function applyTheme(value: string | null) {
  if (value === 'dark' || value === 'light') document.documentElement.dataset.theme = value;
  else delete document.documentElement.dataset.theme;
  theme.value = document.documentElement.dataset.theme ?? 'system';
}
applyTheme(document.documentElement.dataset.theme ?? null);
theme.onchange = () => {
  applyTheme(theme.value);
  try {
    if (theme.value === 'system') localStorage.removeItem(key);
    else localStorage.setItem(key, theme.value);
  } catch {
    /* The choice still applies on this page. */
  }
};
window.addEventListener('storage', (event) => {
  if (event.key === key || event.key === null) applyTheme(event.newValue);
});
