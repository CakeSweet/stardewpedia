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
  getVillagerSeasonalSchedule,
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

test('All 34 villagers resolve to map spots and 4 seasonal routines with chronological specific days and clean regular schedules', () => {
  assert.equal(VILLAGERS.length, 34);
  const FORBIDDEN_REGULAR_PATTERN =
    /\b(rain|green rain|festival|night market|trout derby|squidfest|resort|chuva|chuva verde|mercado noturno)\b/i;

  for (const villager of VILLAGERS) {
    const locations = getVillagerMapLocations(villager);
    assert.ok(
      locations.length >= 1,
      `Villager ${villager.id} resolved zero map spots`,
    );

    const scheduleEntries = getVillagerScheduleSpots(villager);
    for (const entry of scheduleEntries) {
      assert.ok(entry.condition.en.length > 0 && entry.condition.pt.length > 0);
      assert.ok(entry.schedule.en.length > 0 && entry.schedule.pt.length > 0);
    }

    const seasonal = getVillagerSeasonalSchedule(villager);
    assert.deepEqual(
      seasonal.map((s) => s.season),
      ['spring', 'summer', 'fall', 'winter'],
    );
    for (const s of seasonal) {
      assert.ok(
        s.regularSchedule.length >= 1,
        `Villager ${villager.id} missing regularSchedule in ${s.season}`,
      );
      // Verify specific days are strictly sorted in chronological order
      for (let i = 1; i < s.specificDays.length; i++) {
        const prev = s.specificDays[i - 1].day ?? 0;
        const curr = s.specificDays[i].day ?? 0;
        assert.ok(
          prev <= curr,
          `${villager.id} ${s.season} specificDays not chronological: ${prev} before ${curr}`,
        );
      }
      // Verify Regular Schedule never leaks Rain, Green Rain, Festivals, Night Market, etc.
      for (const blk of s.regularSchedule) {
        assert.equal(
          FORBIDDEN_REGULAR_PATTERN.test(blk.title.en) || FORBIDDEN_REGULAR_PATTERN.test(blk.title.pt),
          false,
          `${villager.id} ${s.season} regularSchedule title leaked special condition: "${blk.title.en}" / "${blk.title.pt}"`,
        );
      }
      for (const block of [...s.specificDays, ...s.conditions, ...s.regularSchedule]) {
        assert.ok(block.title.en.length > 0 && block.title.pt.length > 0);
        assert.ok(block.primarySpot.name.en.length > 0 && block.primarySpot.name.pt.length > 0);
        assert.ok(block.steps.length >= 1, `${villager.id} ${s.season} block "${block.title.en}" has no steps`);
        for (const step of block.steps) {
          assert.ok(step.time.en.length > 0 && step.time.pt.length > 0);
          assert.ok(step.spot.name.en.length > 0 && step.spot.name.pt.length > 0);
          assert.ok(step.text.en.length > 0 && step.text.pt.length > 0);
          assert.equal(
            /\b(em|Em|de|De)\s+(o|a|os|as)\b|'s\s/.test(step.text.pt),
            false,
            `${villager.id} ${s.season} PT step has uncontracted preposition or possessive: "${step.text.pt}"`,
          );
        }
      }
    }
  }
});

test('Specific days are omitted when an NPC has none in a season, Desert goes to 31/34 villagers unconditionally, and static NPCs have empty conditions', () => {
  const emily = VILLAGERS.find((v) => v.id === 'emily')!;
  const alex = VILLAGERS.find((v) => v.id === 'alex')!;
  const abigail = VILLAGERS.find((v) => v.id === 'abigail')!;
  const dwarf = VILLAGERS.find((v) => v.id === 'dwarf')!;
  const krobus = VILLAGERS.find((v) => v.id === 'krobus')!;
  const wizard = VILLAGERS.find((v) => v.id === 'wizard')!;

  const desertCount = VILLAGERS.filter((v) => doesVillagerGoToDesert(v)).length;
  assert.equal(desertCount, 31);

  assert.equal(doesVillagerGoToDesert(emily), true);
  assert.equal(doesVillagerGoToDesert(dwarf), false);
  assert.equal(doesVillagerGoToDesert(krobus), false);
  assert.equal(doesVillagerGoToDesert(wizard), false);

  // Calico Desert spot shows up unconditionally without Vault bundle gating for Emily and only tags desert-region spots
  const emilyDesertSpots = getVillagerScheduleSpots(emily).filter((e) => e.isDesert);
  assert.equal(emilyDesertSpots.length, 1);
  assert.equal(emilyDesertSpots[0].spot.region, 'desert');
  // And never for Dwarf, Krobus, or Wizard
  for (const staticNpc of [dwarf, krobus, wizard]) {
    assert.equal(
      getVillagerScheduleSpots(staticNpc).some((e) => e.isDesert),
      false,
    );
    for (const s of getVillagerSeasonalSchedule(staticNpc)) {
      assert.equal(s.specificDays.length, 0);
      assert.equal(s.conditions.length, 0);
    }
  }

  // Seasons without specific days return empty specificDays array
  const emilySummer = getVillagerSeasonalSchedule(emily).find((s) => s.season === 'summer')!;
  assert.equal(emilySummer.specificDays.length, 0);
  assert.ok(emilySummer.conditions.some((c) => /Green Rain/i.test(c.title.en)));

  const alexFall = getVillagerSeasonalSchedule(alex).find((s) => s.season === 'fall')!;
  assert.equal(alexFall.specificDays.length, 0);

  // Abigail Spring regularSchedule starts at 9:00 AM and steps chronologically without Rain or Wednesday mixed in
  const abigailSpring = getVillagerSeasonalSchedule(abigail).find((s) => s.season === 'spring')!;
  assert.equal(abigailSpring.regularSchedule.length, 1);
  assert.equal(abigailSpring.regularSchedule[0].steps[0].time.en, '9:00 AM');
  assert.ok(abigailSpring.specificDays.length >= 4);
  assert.ok(abigailSpring.conditions.some((c) => /Rain/i.test(c.title.en)));
  assert.ok(abigailSpring.conditions.some((c) => /Wednesday/i.test(c.title.en)));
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
