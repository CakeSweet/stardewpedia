import test from 'node:test';
import assert from 'node:assert/strict';
import { VILLAGERS } from '../data/villagers';
import { FISH_LIST } from '../data/fish';
import {
  MAP_SPOTS,
  doesVillagerGoToDesert,
  getFishMapLocations,
  getVillagerMapLocations,
  getVillagerScheduleSpots,
  isBusBundleCompleted,
} from '../data/worldMap';

test('Every map spot has valid 0..100 percentage coordinates and localized labels', () => {
  const spots = Object.values(MAP_SPOTS);
  assert.ok(spots.length >= 30);

  for (const spot of spots) {
    assert.ok(spot.x >= 0 && spot.x <= 100, `${spot.id} x out of bounds: ${spot.x}`);
    assert.ok(spot.y >= 0 && spot.y <= 100, `${spot.id} y out of bounds: ${spot.y}`);
    if (spot.region === 'ginger_island') {
      assert.ok(spot.gingerCoords, `${spot.id} missing gingerCoords`);
      assert.ok(spot.gingerCoords.x >= 0 && spot.gingerCoords.x <= 100);
      assert.ok(spot.gingerCoords.y >= 0 && spot.gingerCoords.y <= 100);
    }
    assert.ok(spot.name.en.length > 0 && spot.name.pt.length > 0, `${spot.id} missing name`);
    assert.ok(spot.villagerHint.en.length > 0 && spot.villagerHint.pt.length > 0);
    assert.ok(spot.fishHint.en.length > 0 && spot.fishHint.pt.length > 0);
  }
});

test('All 34 villagers resolve to at least one interactive map location spot and localized schedules', () => {
  assert.equal(VILLAGERS.length, 34);
  for (const villager of VILLAGERS) {
    const locations = getVillagerMapLocations(villager);
    assert.ok(
      locations.length >= 1,
      `Villager ${villager.id} resolved zero map spots`,
    );
    const scheduleEntries = getVillagerScheduleSpots(villager, true);
    for (const entry of scheduleEntries) {
      assert.ok(entry.condition.en.length > 0 && entry.condition.pt.length > 0);
      assert.ok(entry.schedule.en.length > 0 && entry.schedule.pt.length > 0);
    }
  }
});

test('isBusBundleCompleted requires all 4 Vault bundles to be completed', () => {
  assert.equal(isBusBundleCompleted({}), false);
  assert.equal(isBusBundleCompleted({ v_2500: true, v_5000: true, v_10000: true }), false);
  assert.equal(
    isBusBundleCompleted({
      v_2500: true,
      v_5000: true,
      v_10000: true,
      v_25000: true,
    }),
    true,
  );
});

test('Desert button only appears when Bus bundle is completed AND the villager goes to Calico Desert', () => {
  const emily = VILLAGERS.find((v) => v.id === 'emily')!;
  const dwarf = VILLAGERS.find((v) => v.id === 'dwarf')!;
  const krobus = VILLAGERS.find((v) => v.id === 'krobus')!;
  const wizard = VILLAGERS.find((v) => v.id === 'wizard')!;

  assert.equal(doesVillagerGoToDesert(emily), true);
  assert.equal(doesVillagerGoToDesert(dwarf), false);
  assert.equal(doesVillagerGoToDesert(krobus), false);
  assert.equal(doesVillagerGoToDesert(wizard), false);

  assert.equal(
    getVillagerScheduleSpots(emily, false).some((e) => e.isDesert),
    false,
  );
  assert.equal(
    getVillagerScheduleSpots(emily, true).some((e) => e.isDesert),
    true,
  );
  assert.equal(
    getVillagerScheduleSpots(dwarf, true).some((e) => e.isDesert),
    false,
  );
  assert.equal(
    getVillagerScheduleSpots(krobus, true).some((e) => e.isDesert),
    false,
  );
  assert.equal(
    getVillagerScheduleSpots(wizard, true).some((e) => e.isDesert),
    false,
  );
});

test('All 40 fish resolve to at least one interactive map location spot', () => {
  assert.equal(FISH_LIST.length, 40);
  for (const fish of FISH_LIST) {
    const locations = getFishMapLocations(fish);
    assert.ok(
      locations.length >= 1,
      `Fish ${fish.id} resolved zero map spots`,
    );
  }
});

test('Multi-location fish like Catfish and Lava Eel resolve all matching spots', () => {
  const catfish = FISH_LIST.find((f) => f.id === 'catfish');
  assert.ok(catfish);
  const catfishSpots = getFishMapLocations(catfish).map((s) => s.id);
  assert.deepEqual(catfishSpots, ['town_river', 'secret_woods']);

  const lavaEel = FISH_LIST.find((f) => f.id === 'lava_eel');
  assert.ok(lavaEel);
  const lavaSpots = getFishMapLocations(lavaEel).map((s) => s.id);
  assert.deepEqual(lavaSpots, ['the_mines', 'volcano_caldera']);
});
