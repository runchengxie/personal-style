import { test } from 'node:test';
import assert from 'node:assert/strict';
import { followUp, summary, parseJournal, blank } from './model.ts';
const garment = {
  ...blank,
  id: 'A',
  title: 'Shirt',
  price: '90',
  currency: 'USD',
  date: '2026-01-01',
};
const outfit = {
  ...blank,
  id: 'B',
  title: 'Test',
  kind: 'outfit',
  date: '2026-01-02',
  items: ['A', 'A'],
  tags: 'Blue, blue，white',
  rating: '4',
};
const parse = (entries) => parseJournal(JSON.stringify({ version: 1, entries }));
test('wear cost, unused inventory and unique rated tags', () => {
  const s = summary(
    parse([
      garment,
      { ...garment, id: 'C' },
      outfit,
      { ...outfit, id: 'D', rating: '2' },
      { ...outfit, id: 'E', kind: 'idea' },
    ]),
  );
  assert.equal(s.usage[0].perWear, 45);
  assert.equal(s.usage[1].perWear, null);
  assert.equal(s.unused, 1);
  assert.deepEqual(s.preferences[0], { tag: 'blue', count: 2, average: 3 });
  assert.deepEqual(summary([]).preferences, []);
});
test('reject malformed profiles and broken links', () => {
  for (const rows of [
    [outfit],
    [garment, garment],
    [{ ...garment, price: '-1' }],
    [{ ...garment, photos: ['https://example.org'] }],
    [{ ...garment, rating: '8' }],
  ])
    assert.throws(() => parse(rows));
  assert.throws(() => parseJournal('{"version":2,"entries":[]}'));
});

test('empty inventory, unrated looks and photos stay separate from preference samples', () => {
  const saved = parse([
    { ...outfit, items: [], rating: '', photos: ['data:image/png;base64,AAAA'] },
  ]);
  assert.equal(saved[0].photos.length, 1);
  assert.deepEqual(summary(saved), { usage: [], preferences: [], unused: 0, looks: 1 });
});

test('legacy input, linked reviews and fabric records stay separate from wear counts', () => {
  const cut = {
    ...blank,
    id: 'C',
    kind: 'cut',
    date: '2026-12-24',
    title: 'Sweep',
    rating: '4',
    tags: 'side',
  };
  const review = { ...followUp(cut, 14), id: 'R', rating: '2' };
  const swatch = {
    ...blank,
    id: 'S',
    kind: 'swatch',
    date: cut.date,
    title: 'A',
    dpi: '1200',
    composition: 'cotton',
  };
  const legacy = { ...garment };
  for (const key of ['origin', 'composition', 'dpi', 'structure']) delete legacy[key];
  const data = parse([legacy, cut, review, swatch]);
  assert.equal(data[0].origin, '');
  assert.equal(data[2].date, '2027-01-07');
  assert.equal(followUp(cut, 30).date, '2027-01-23');
  assert.equal(data[3].dpi, '1200');
  assert.equal(summary(data).preferences[0].count, 1);
  assert.equal(summary(data).usage.length, 1);
  assert.throws(() => parse([review]));
  assert.throws(() => parse([cut, { ...review, date: '2025-01-01' }]));
  assert.throws(() => parse([{ ...swatch, dpi: '-1' }]));
});
