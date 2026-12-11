import type { SpecialPower, SpecialPowerCategory } from '../types/stardew';
import { matchesText } from './searchFilter';

export interface SpecialPowersFilterOptions {
  category: SpecialPowerCategory | 'all';
  hideCollected: boolean;
  query: string;
}

export interface SpecialPowerProgressStats {
  total: number;
  collected: number;
  pct: number;
  byCategory: Record<SpecialPowerCategory, { total: number; collected: number }>;
}

export function getPowerProgressStats(
  powers: SpecialPower[],
  checkedMap: Record<string, boolean>,
): SpecialPowerProgressStats {
  const byCategory: Record<SpecialPowerCategory, { total: number; collected: number }> = {
    special_item: { total: 0, collected: 0 },
    power_book: { total: 0, collected: 0 },
    mastery: { total: 0, collected: 0 },
  };

  let collected = 0;
  for (const item of powers) {
    byCategory[item.category].total += 1;
    if (checkedMap[item.id]) {
      collected += 1;
      byCategory[item.category].collected += 1;
    }
  }

  const total = powers.length;
  const pct = total > 0 ? Math.round((collected / total) * 100) : 0;

  return { total, collected, pct, byCategory };
}

export function filterSpecialPowers(
  powers: SpecialPower[],
  checkedMap: Record<string, boolean>,
  options: SpecialPowersFilterOptions,
): SpecialPower[] {
  return powers.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (options.hideCollected && checkedMap[item.id]) {
      return false;
    }
    if (options.query.trim()) {
      const q = options.query;
      const hitName = matchesText(item.name, q);
      const hitEffect = matchesText(item.effect, q);
      const hitSource = matchesText(item.sourceSummary, q);
      const hitSteps = item.howToGet.some((step) => matchesText(step, q));
      if (!hitName && !hitEffect && !hitSource && !hitSteps) {
        return false;
      }
    }
    return true;
  });
}
