export const kinds = ['garment', 'outfit', 'cut', 'purchase', 'idea', 'swatch', 'review'] as const;
export type Kind = (typeof kinds)[number];
export type Entry = {
  id: string;
  kind: Kind;
  date: string;
  title: string;
  detail: string;
  tags: string;
  rating: string;
  price: string;
  currency: string;
  size: string;
  occasion: string;
  items: string[];
  photos: string[];
  origin: string;
  composition: string;
  dpi: string;
  structure: string;
};
export const blank: Entry = {
  id: '',
  kind: 'garment',
  title: '',
  date: '',
  detail: '',
  tags: '',
  rating: '',
  price: '',
  currency: '',
  size: '',
  occasion: '',
  items: [],
  photos: [],
  origin: '',
  composition: '',
  dpi: '',
  structure: '',
};
export function parseJournal(text: string): Entry[] {
  const doc = JSON.parse(text);
  const fail = () => {
    throw Error('Invalid journal');
  };
  if (doc?.version !== 1 || !Array.isArray(doc.entries)) fail();
  const ids = new Set<string>();
  for (const e of doc.entries) {
    if (!e || typeof e !== 'object') fail();
    // Earlier v1 journals predate the swatch and review fields.
    for (const key of ['origin', 'composition', 'dpi', 'structure'])
      if (!Object.hasOwn(e, key)) e[key] = '';
    if (Object.keys(e).length !== Object.keys(blank).length) fail();
    for (const k of Object.keys(blank)) {
      if (k === 'items' || k === 'photos') {
        if (!Array.isArray(e[k]) || e[k].some((s: unknown) => typeof s !== 'string')) fail();
      } else if (typeof e[k] !== 'string') fail();
    }
    if (
      !kinds.includes(e.kind) ||
      !e.title.trim() ||
      !e.id ||
      ids.has(e.id) ||
      !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(e.date)
    )
      fail();
    if (
      !/^[1-5]?$/.test(e.rating) ||
      (e.price !== '' &&
        (!/^\d+(\.\d{1,2})?$/.test(e.price) ||
          !Number.isFinite(+e.price) ||
          !/^[A-Z]{3}$/.test(e.currency)))
    )
      fail();
    if (
      e.photos.length > 2 ||
      e.photos.some(
        (s: string) =>
          s.length > 4200000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(s),
      )
    )
      fail();
    ids.add(e.id);
  }
  const garments = new Set(
    doc.entries.filter((e: Entry) => e.kind === 'garment').map((e: Entry) => e.id),
  );
  for (const e of doc.entries) {
    if (e.items.some((id: string) => !garments.has(id))) fail();
  }
  for (const row of doc.entries) {
    if (row.kind === 'review') {
      const cut = doc.entries.find((c: Entry) => c.kind === 'cut' && c.id === row.origin);
      if (!cut || row.date < cut.date) fail();
    } else if (row.origin) fail();
    if (row.dpi && !/^[1-9][0-9]{0,4}$/.test(row.dpi)) fail();
  }
  return doc.entries;
}
export function summary(rows: Entry[]) {
  const garments = rows.filter((e) => e.kind === 'garment');
  const looks = rows.filter((e) => e.kind === 'outfit');
  const usage = garments.map((item) => {
    const count = looks.filter((e) => e.items.includes(item.id)).length;
    return { item, count, perWear: count && item.price !== '' ? Number(item.price) / count : null };
  });
  const tags = new Map<string, number[]>();
  for (const row of rows) {
    if (!row.rating || !['cut', 'outfit'].includes(row.kind)) continue;
    const unique = new Set(
      row.tags
        .toLowerCase()
        .split(/[,，]/)
        .map((v) => v.trim())
        .filter(Boolean),
    );
    for (const tag of unique) {
      const ratings = tags.get(tag) ?? [];
      ratings.push(Number(row.rating));
      tags.set(tag, ratings);
    }
  }
  const preferences = Array.from(tags, ([tag, ratings]) => ({
    tag,
    count: ratings.length,
    average: ratings.reduce((a, b) => a + b) / ratings.length,
  })).sort((a, b) => b.count - a.count);
  return { usage, preferences, unused: usage.filter((r) => !r.count).length, looks: looks.length };
}

export function followUp(cut: Entry, days: number): Entry {
  const d = new Date(cut.date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return {
    ...blank,
    kind: 'review',
    origin: cut.id,
    title: cut.title,
    tags: cut.tags,
    date: d.toISOString().slice(0, 10),
  };
}
