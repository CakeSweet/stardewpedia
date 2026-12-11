import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { SPECIAL_POWERS } from '../data/specialPowers';
import { SPECIAL_POWER_SPRITES } from '../data/sprites';
import { filterSpecialPowers, getPowerProgressStats } from './specialPowers';

test('SPECIAL_POWERS includes all 12 special items, 19 power books, and 5 masteries with complete bilingual guides', () => {
  assert.equal(SPECIAL_POWERS.length, 36);

  const ids = new Set<string>();
  const counts = { special_item: 0, power_book: 0, mastery: 0 };

  for (const item of SPECIAL_POWERS) {
    assert.ok(!ids.has(item.id), `Duplicate id: ${item.id}`);
    ids.add(item.id);
    counts[item.category] += 1;

    assert.ok(item.name.en.trim().length > 0);
    assert.ok(item.name.pt.trim().length > 0);
    assert.ok(item.effect.en.trim().length > 0);
    assert.ok(item.effect.pt.trim().length > 0);
    assert.ok(item.sourceSummary.en.trim().length > 0);
    assert.ok(item.sourceSummary.pt.trim().length > 0);
    assert.ok(item.howToGet.length >= 2, `${item.id} should have detailed steps`);
    for (const step of item.howToGet) {
      assert.ok(step.en.trim().length > 0);
      assert.ok(step.pt.trim().length > 0);
    }
  }

  assert.equal(counts.special_item, 12);
  assert.equal(counts.power_book, 19);
  assert.equal(counts.mastery, 5);
});

test('every SPECIAL_POWERS entry maps to an existing official PNG sprite in public/sprites', () => {
  for (const item of SPECIAL_POWERS) {
    const spriteRel = SPECIAL_POWER_SPRITES[item.iconKey];
    assert.ok(spriteRel, `Missing sprite mapping for iconKey: ${item.iconKey}`);
    assert.ok(spriteRel.endsWith('.png'), `Expected PNG sprite for ${item.iconKey}, got ${spriteRel}`);
    const fullPath = path.resolve(process.cwd(), 'public', spriteRel);
    assert.ok(fs.existsSync(fullPath), `Missing sprite file on disk: ${fullPath}`);
    const header = fs.readFileSync(fullPath).subarray(0, 8);
    assert.deepEqual(
      [...header],
      [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
      `Invalid PNG signature in ${fullPath}`,
    );
  }
});

test('getPowerProgressStats calculates totals and category breakdowns accurately', () => {
  const checked = {
    skull_key: true,
    rusty_key: true,
    price_catalogue: true,
    farming_mastery: true,
  };
  const stats = getPowerProgressStats(SPECIAL_POWERS, checked);
  assert.equal(stats.total, 36);
  assert.equal(stats.collected, 4);
  assert.equal(stats.pct, 11);
  assert.deepEqual(stats.byCategory.special_item, { total: 12, collected: 2 });
  assert.deepEqual(stats.byCategory.power_book, { total: 19, collected: 1 });
  assert.deepEqual(stats.byCategory.mastery, { total: 5, collected: 1 });
});

test('filterSpecialPowers filters by category, hideCollected, and bilingual query', () => {
  const checked = { skull_key: true, price_catalogue: true };

  const onlyMasteries = filterSpecialPowers(SPECIAL_POWERS, checked, {
    category: 'mastery',
    hideCollected: false,
    query: '',
  });
  assert.equal(onlyMasteries.length, 5);

  const uncollectedBooks = filterSpecialPowers(SPECIAL_POWERS, checked, {
    category: 'power_book',
    hideCollected: true,
    query: '',
  });
  assert.equal(uncollectedBooks.length, 18);
  assert.ok(!uncollectedBooks.some((p) => p.id === 'price_catalogue'));

  const ptSearch = filterSpecialPowers(SPECIAL_POWERS, checked, {
    category: 'all',
    hideCollected: false,
    query: 'lixeira dourada',
  });
  assert.equal(ptSearch.length, 1);
  assert.equal(ptSearch[0].id, 'the_alleyway_buffet');
});
