import { followUp, blank, kinds, parseJournal, summary, type Entry, type Kind } from './model';
import { copy } from './labels';
const $ = <T extends HTMLElement = HTMLInputElement>(id: string) =>
  document.getElementById(id) as T;
const fileName = 'style-journal-v1.json';
let lang: 0 | 1 = 0;
try {
  if (localStorage.getItem('style-journal.lang') === 'zh') lang = 1;
} catch {}
type TextKey = keyof typeof copy;
const t = (key: TextKey) => copy[key][lang];
const date = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
let originId = '';
let rows: Entry[] = [],
  active = '',
  photos: string[] = [],
  dirty = false,
  modified = false,
  busy = false;
let folder: FileSystemDirectoryHandle | undefined;
let snapshot: string | undefined;
const form = $<HTMLFormElement>('entry');
const textFields = [
  'composition',
  'dpi',
  'structure',
  'date',
  'title',
  'size',
  'price',
  'currency',
  'occasion',
  'tags',
  'rating',
  'detail',
] as const;
const kind = () => $('kind').value as Kind;
const options = () => kinds.filter((v) => v !== 'review').map((v) => new Option(t(v), v));
function line(parent: HTMLElement, tag: string, value: string) {
  const n = document.createElement(tag);
  n.textContent = value;
  parent.append(n);
  return n;
}
function control(parent: HTMLElement, key: TextKey, fn: () => void) {
  const b = line(parent, 'button', t(key)) as HTMLButtonElement;
  b.type = 'button';
  b.onclick = fn;
}
function notice(key: TextKey) {
  $('status').textContent = t(key);
}
function picture(el: HTMLElement, url: string) {
  const img = document.createElement('img');
  img.alt = t('photos');
  img.src = url;
  el.append(img);
}
function preview() {
  const box = $('preview');
  box.replaceChildren();
  photos.forEach((v, i) => {
    picture(box, v);
    control(box, 'unlink', () => {
      photos.splice(i, 1);
      modified = true;
      preview();
    });
  });
}
function fields() {
  for (const el of form.querySelectorAll<HTMLElement>('[data-k]')) {
    el.hidden = !el.dataset.k!.split(' ').includes(kind());
    el.querySelectorAll<HTMLInputElement>('input').forEach((i) => (i.disabled = !!el.hidden));
  }
  const prompts = {
    swatch: 'weave',
    review: 'progress',
    garment: 'fit',
    cut: 'time',
    outfit: 'wear',
    idea: 'why',
    purchase: 'buy',
  } as const;
  $('detail').placeholder = t(prompts[kind()]);
  $('currency').required = !!$('price').value;
}
function edit(e: Entry = blank) {
  active = e.id;
  originId = e.origin;
  $('kind').replaceChildren(...options());
  if (e.kind === 'review') $('kind').append(new Option(t('review'), 'review'));
  form.reset();
  $('kind').disabled = !!active || !!originId;
  $('kind').value = e.kind;
  for (const k of textFields) $(k).value = e[k];
  $('date').value = e.date || date();
  $('items').replaceChildren();
  for (const g of rows.filter((r) => r.kind === 'garment')) {
    const label = line($('items'), 'label', '');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = g.id;
    box.checked = e.items.includes(g.id);
    label.append(box, ' ' + g.title + ' · ' + g.id.slice(0, 6));
  }
  photos = [...e.photos];
  preview();
  fields();
  modified = false;
}
function stats() {
  const box = $('stats');
  box.replaceChildren();
  const s = summary(rows);
  line(
    box,
    'p',
    t('count') + ' ' + s.looks + ' · ' + t('unused') + ' ' + s.unused + ' / ' + s.usage.length,
  );
  line(box, 'h3', t('usage'));
  if (!s.usage.length) line(box, 'p', t('empty'));
  for (const r of s.usage) {
    const cost = r.perWear === null ? '—' : r.item.currency + ' ' + r.perWear.toFixed(2);
    line(box, 'div', r.item.title + ' · ' + r.count + ' · ' + cost);
  }
  line(box, 'h3', t('prefs'));
  if (!s.preferences.length) line(box, 'p', t('none'));
  for (const r of s.preferences)
    line(box, 'div', r.tag + ' · ' + r.average.toFixed(1) + ' / 5 · n=' + r.count);
}
function render() {
  $('mode').textContent = t(folder ? 'connected' : 'manual');
  stats();
  const box = $('rows');
  box.replaceChildren();
  const q = $('search').value.toLowerCase();
  for (const e of rows.toSorted((a, b) => b.date.localeCompare(a.date))) {
    if (
      ($('filter').value && $('filter').value !== e.kind) ||
      ![e.title, e.tags, e.composition, e.structure, e.dpi, e.detail]
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
      continue;
    const el = line(box, 'article', '');
    line(
      el,
      'small',
      [e.date, t(e.kind), e.id.slice(0, 6), e.rating && '★ ' + e.rating]
        .filter(Boolean)
        .join(' · '),
    );
    line(el, 'h3', e.title);
    line(
      el,
      'div',
      [
        e.size,
        e.composition,
        e.structure,
        e.dpi && e.dpi + ' DPI',
        e.origin && t('cut') + ' ' + rows.find((r) => r.id === e.origin)?.date,
        e.price && e.currency + ' ' + e.price,
        e.occasion,
        e.tags,
        ...e.items.map((id) => rows.find((r) => r.id === id)?.title),
      ]
        .filter(Boolean)
        .join(' · '),
    );
    line(el, 'p', e.detail);
    const gallery = line(el, 'div', '');
    gallery.className = 'photos';
    e.photos.forEach((photo) => picture(gallery, photo));
    const buttons = line(el, 'div', '');
    buttons.className = 'row';
    if (e.kind === 'cut') {
      for (const days of [14, 30]) {
        const next = followUp(e, days);
        const existing = rows.find((r) => r.origin === e.id && r.date === next.date);
        control(buttons, days === 14 ? 'week2' : 'month', () => {
          if (modified && !confirm(t('replace'))) return;
          edit(existing ?? next);
          modified = !existing;
          form.scrollIntoView();
        });
      }
    }
    control(buttons, 'edit', () => {
      if (modified && !confirm(t('replace'))) return;
      edit(e);
      form.scrollIntoView();
    });
    control(buttons, 'remove', () => {
      if (rows.some((r) => r.items.includes(e.id) || r.origin === e.id)) return alert(t('linked'));
      if (!modified && confirm(t('question'))) void commit(rows.filter((r) => r.id !== e.id));
      else if (modified) alert(t('discard'));
    });
  }
  if (!box.childElementCount) line(box, 'p', t('empty'));
}
function translate() {
  document.documentElement.lang = lang ? 'zh-CN' : 'en';
  $('language').textContent = lang ? 'English' : '中文';
  document
    .querySelectorAll<HTMLElement>('[data-t]')
    .forEach((n) => (n.textContent = t(n.dataset.t as TextKey)));
  const k = kind() || 'garment',
    filter = $('filter').value;
  $('kind').replaceChildren(...options());
  if (originId) $('kind').append(new Option(t('review'), 'review'));
  $('kind').value = k;
  $('filter').replaceChildren(
    new Option(t('all'), ''),
    ...options(),
    new Option(t('review'), 'review'),
  );
  $('filter').value = filter;
  $('filter').setAttribute('aria-label', t('kind'));
  $('search').placeholder = t('find');
  $('status').textContent = '';
  preview();
  fields();
  render();
}
function serialize(entries: Entry[]) {
  // Preserve the original v1 record layout for journals without new record types.
  const records = entries.map(({ origin, composition, structure, dpi, ...base }) => {
    if (base.kind === 'review') return { ...base, origin };
    if (base.kind === 'swatch') return { ...base, composition, structure, dpi };
    return base;
  });
  return JSON.stringify({ version: 1, entries: records });
}
async function read(dir: FileSystemDirectoryHandle) {
  try {
    return await (await (await dir.getFileHandle(fileName)).getFile()).text();
  } catch (e) {
    if (e instanceof DOMException && e.name === 'NotFoundError') return undefined;
    throw e;
  }
}
function lock(yes: boolean) {
  busy = yes;
  for (const el of [form, $('rows'), $('open'), $('connect'), $('backup'), $('language')])
    el.inert = yes;
}
async function commit(entries: Entry[]) {
  if (busy) return;
  lock(true);
  try {
    const json = serialize(entries);
    parseJournal(json);
    if (folder) {
      const dir = folder;
      await navigator.locks.request('personal-style.journal.write', async () => {
        if ((await read(dir)) !== snapshot) throw Error('Changed on disk');
        const stream = await (await dir.getFileHandle(fileName, { create: true })).createWritable();
        await stream.write(json);
        await stream.close();
        snapshot = json;
      });
    }
    rows = entries;
    dirty = !folder;
    edit();
    render();
    notice(folder ? 'saved' : 'changed');
  } catch {
    notice('error');
  } finally {
    lock(false);
  }
}
function image(file: File) {
  return new Promise<string>((resolve, reject) => {
    if (file.size > 3000000 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
      return reject();
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
form.onsubmit = async (e) => {
  e.preventDefault();
  if (busy) return;
  const row: Entry = {
    ...blank,
    origin: originId,
    kind: kind(),
    id: active || crypto.randomUUID(),
  };
  for (const field of textFields) if (!$(field).disabled) row[field] = $(field).value.trim();
  row.currency = row.currency.toUpperCase();
  row.items = Array.from(
    form.querySelectorAll<HTMLInputElement>('#items input:checked:enabled'),
    (c) => c.value,
  );
  lock(true);
  notice('working');
  try {
    const files = Array.from($('images').files ?? []);
    if (files.length + photos.length > 2) throw Error('Too many photos');
    row.photos = photos.concat(await Promise.all(files.map(image)));
  } catch {
    notice('error');
    lock(false);
    return;
  }
  lock(false);
  await commit([row, ...rows.filter((r) => r.id !== active)]);
};
async function openJournal(dir?: FileSystemDirectoryHandle, file?: File) {
  if (!dir && !file) return;
  lock(true);
  try {
    const text = dir ? await read(dir) : await file!.text();
    const list = text === undefined ? [] : parseJournal(text);
    folder = dir;
    snapshot = text;
    rows = list;
    dirty = false;
    $('filter').value = '';
    $('search').value = '';
    $('status').textContent = '';
    edit();
    render();
  } catch {
    notice('error');
  } finally {
    lock(false);
  }
}
const canReplace = () => !(dirty || modified) || confirm(t('replace'));
$('connect').onclick = async () => {
  if (!canReplace()) return;
  if (!('showDirectoryPicker' in window)) return notice('unsupported');
  try {
    const dir = await (
      window as Window & {
        showDirectoryPicker(opts: { mode: string }): Promise<FileSystemDirectoryHandle>;
      }
    ).showDirectoryPicker({ mode: 'readwrite' });
    await openJournal(dir);
  } catch (e) {
    if (!(e instanceof DOMException && e.name === 'AbortError')) notice('error');
  }
};
$('open').onclick = () => {
  if (canReplace()) {
    $('file').value = '';
    $('file').click();
  }
};
$('file').onchange = () => openJournal(undefined, $('file').files?.[0]);
$('backup').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([serialize(rows)], { type: 'application/json' }));
  a.download = 'style-backup-' + date() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  dirty = false;
};
$('language').onclick = () => {
  lang = lang ? 0 : 1;
  try {
    localStorage.setItem('style-journal.lang', lang ? 'zh' : 'en');
  } catch {}
  translate();
};
$('kind').onchange = fields;
$('price').oninput = fields;
form.oninput = () => (modified = true);
$('cancel').onclick = () => {
  if (!modified || confirm(t('replace'))) edit();
};
$('search').oninput = render;
$('filter').onchange = render;
addEventListener('beforeunload', (e) => {
  if (dirty || modified || busy) {
    e.preventDefault();
  }
});
translate();
edit();
