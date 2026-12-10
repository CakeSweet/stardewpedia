import test from 'node:test';
import assert from 'node:assert/strict';
import { CROPS } from '../data/crops';
import {
  calculateCropProfit,
  getEffectiveGrowDays,
  getUnitSellPrice,
  rankCropsByProfit,
} from './cropCalculator';

test('getEffectiveGrowDays applies Speed-Gro and Agriculturist correctly', () => {
  assert.equal(getEffectiveGrowDays(13, 'none', false), 13);
  assert.equal(getEffectiveGrowDays(13, 'deluxe_speed_gro', false), 9); // floor(13 * 0.75)
  assert.equal(getEffectiveGrowDays(4, 'speed_gro', false), 3); // floor(4 * 0.9)
  assert.equal(getEffectiveGrowDays(12, 'deluxe_speed_gro', true), 7); // floor(12 * 0.65)
});

test('Parsnip planted on Spring Day 1 produces 6 harvests in 28-day Spring', () => {
  const parsnip = CROPS.find((c) => c.id === 'parsnip')!;
  const result = calculateCropProfit(parsnip, {
    season: 'spring',
    startDay: 1,
    fertilizer: 'none',
    processing: 'raw',
    tiller: false,
    artisan: false,
    agriculturist: false,
  });
  // Days remaining = 27; 27 / 4 = 6 harvests
  assert.equal(result.harvests, 6);
  assert.equal(result.seedCost, 120);
  assert.equal(result.grossRevenue, 210);
  assert.equal(result.netProfit, 90);
});

test('Strawberry planted on Spring Day 13 yields 2 harvests (Day 21 and Day 25)', () => {
  const strawberry = CROPS.find((c) => c.id === 'strawberry')!;
  const result = calculateCropProfit(strawberry, {
    season: 'spring',
    startDay: 13,
    fertilizer: 'none',
    processing: 'raw',
    tiller: false,
    artisan: false,
    agriculturist: false,
  });
  // Days remaining = 15. First harvest = 8 (day 21), regrowth = 4 (day 25) -> 2 harvests
  assert.equal(result.harvests, 2);
});

test('Dehydrator 1.6 calculates Dried Fruit per-item value with Artisan', () => {
  const blueberry = CROPS.find((c) => c.id === 'blueberry')!;
  const res = getUnitSellPrice(blueberry, {
    fertilizer: 'none',
    processing: 'dehydrator',
    tiller: false,
    artisan: true,
  });
  // (50 * 1.5 + 5) * 1.4 = 80 * 1.4 = 112g per blueberry
  assert.equal(res.processingUsed, 'dehydrator');
  assert.equal(res.unitSellPrice, 112);
});

test('Sweet Gem Berry is exempt from Tiller and falls back to raw in Keg', () => {
  const sweetGem = CROPS.find((c) => c.id === 'sweet_gem_berry')!;
  const res = getUnitSellPrice(sweetGem, {
    fertilizer: 'none',
    processing: 'keg',
    tiller: true,
    artisan: true,
  });
  assert.equal(res.processingUsed, 'raw');
  assert.equal(res.unitSellPrice, 3000);
});

test('Winter includes Powdermelon 1.6 crop and ranks it cleanly', () => {
  const winterRanked = rankCropsByProfit(CROPS, {
    season: 'winter',
    startDay: 1,
    fertilizer: 'none',
    processing: 'keg',
    tiller: false,
    artisan: true,
    agriculturist: false,
  });
  assert.equal(winterRanked.length, 1);
  assert.equal(winterRanked[0].crop.id, 'powdermelon');
  assert.equal(winterRanked[0].harvests, 3);
});
