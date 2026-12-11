import type { Lang, LocalizedText, SectionId } from '../types/stardew';
import { VILLAGERS } from '../data/villagers';
import { BUNDLE_ROOMS } from '../data/bundles';
import { CROPS } from '../data/crops';
import { FISH_LIST } from '../data/fish';
import { MINE_ZONES } from '../data/mines';
import { FESTIVALS } from '../data/calendar';
import { SPECIAL_POWERS } from '../data/specialPowers';

export interface SearchHit {
  id: string;
  section: SectionId;
  title: string;
  subtitle: string;
}

export function normalizeQuery(q: string): string {
  return q
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function matchesText(text: LocalizedText, query: string): boolean {
  const norm = normalizeQuery(query);
  if (!norm) return true;
  return normalizeQuery(text.en).includes(norm) || normalizeQuery(text.pt).includes(norm);
}

export function globalSearchAlmanac(query: string, lang: Lang): SearchHit[] {
  const norm = normalizeQuery(query);
  if (!norm) return [];

  const hits: SearchHit[] = [];

  for (const v of VILLAGERS) {
    const giftMatch =
      v.lovedGifts.some((g) => matchesText(g, norm)) ||
      v.likedGifts.some((g) => matchesText(g, norm));
    if (matchesText(v.name, norm) || giftMatch) {
      hits.push({
        id: `villager-${v.id}`,
        section: 'villagers',
        title: v.name[lang],
        subtitle: v.lovedGifts
          .slice(0, 3)
          .map((g) => g[lang])
          .join(', '),
      });
    }
  }

  for (const f of FESTIVALS) {
    if (matchesText(f.name, norm) || matchesText(f.description, norm)) {
      hits.push({
        id: `fest-${f.id}`,
        section: 'calendar',
        title: f.name[lang],
        subtitle: `${f.season.toUpperCase()} ${f.startDay}`,
      });
    }
  }

  for (const room of BUNDLE_ROOMS) {
    for (const bundle of room.bundles) {
      const itemMatch = bundle.items.find((i) => matchesText(i.name, norm));
      if (matchesText(bundle.name, norm) || itemMatch) {
        hits.push({
          id: `bundle-${bundle.id}`,
          section: 'bundles',
          title: bundle.name[lang],
          subtitle: itemMatch ? `${room.name[lang]} · ${itemMatch.name[lang]}` : room.name[lang],
        });
      }
    }
  }

  for (const crop of CROPS) {
    if (matchesText(crop.name, norm)) {
      hits.push({
        id: `crop-${crop.id}`,
        section: 'crops',
        title: crop.name[lang],
        subtitle: `${crop.growthDays}d · ${crop.sellPrice}g`,
      });
    }
  }

  for (const fish of FISH_LIST) {
    if (matchesText(fish.name, norm) || fish.locations.some((l) => matchesText(l, norm))) {
      hits.push({
        id: `fish-${fish.id}`,
        section: 'fish',
        title: fish.name[lang],
        subtitle: fish.locations.map((l) => l[lang]).join(', '),
      });
    }
  }

  for (const zone of MINE_ZONES) {
    const monsterMatch = zone.monsters.find(
      (m) => matchesText(m.name, norm) || m.drops.some((d) => matchesText(d, norm)),
    );
    if (matchesText(zone.name, norm) || monsterMatch) {
      hits.push({
        id: `mine-${zone.id}`,
        section: 'mines',
        title: monsterMatch ? monsterMatch.name[lang] : zone.name[lang],
        subtitle: zone.name[lang],
      });
    }
  }

  for (const power of SPECIAL_POWERS) {
    if (
      matchesText(power.name, norm) ||
      matchesText(power.effect, norm) ||
      matchesText(power.sourceSummary, norm)
    ) {
      hits.push({
        id: `power-${power.id}`,
        section: 'powers',
        title: power.name[lang],
        subtitle: power.sourceSummary[lang],
      });
    }
  }

  return hits.slice(0, 12);
}
