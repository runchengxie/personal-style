import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summary, parseJournal, blank } from './model.ts';
const garment = { ...blank, id: 'A', title: 'Shirt', price: '90', currency: 'USD', date: '2026-01-01' };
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
  const saved = parse([{ ...outfit, items: [], rating: '', photos: ['data:image/png;base64,AAAA'] }]);
  assert.equal(saved[0].photos.length, 1);
  assert.deepEqual(summary(saved), { usage: [], preferences: [], unused: 0, looks: 1 });
});
