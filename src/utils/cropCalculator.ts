import type {
  Crop,
  CropCalcOptions,
  CropProfitResult,
  FertilizerType,
  ProcessingMode,
} from '../types/stardew';

const SPEED_BONUS_MAP: Record<FertilizerType, number> = {
  none: 0,
  basic_fert: 0,
  quality_fert: 0,
  deluxe_fert: 0,
  speed_gro: 0.1,
  deluxe_speed_gro: 0.25,
  hyper_speed_gro: 0.33,
};

const QUALITY_MULT_MAP: Record<FertilizerType, number> = {
  none: 1.0,
  basic_fert: 1.1,
  quality_fert: 1.22,
  deluxe_fert: 1.4,
  speed_gro: 1.0,
  deluxe_speed_gro: 1.0,
  hyper_speed_gro: 1.0,
};

export function getEffectiveGrowDays(
  baseGrowthDays: number,
  fertilizer: FertilizerType,
  agriculturist: boolean,
): number {
  const rate = Math.min(0.43, SPEED_BONUS_MAP[fertilizer] + (agriculturist ? 0.1 : 0));
  if (rate <= 0) return baseGrowthDays;
  return Math.max(1, Math.floor(baseGrowthDays * (1 - rate)));
}

export function getUnitSellPrice(
  crop: Crop,
  options: Pick<CropCalcOptions, 'fertilizer' | 'processing' | 'tiller' | 'artisan'>,
): { unitSellPrice: number; processingUsed: ProcessingMode } {
  const qualityMult = QUALITY_MULT_MAP[options.fertilizer];
  const tillerEligible = crop.processingType !== 'special';
  const tillerMult = options.tiller && tillerEligible ? 1.1 : 1.0;
  const rawPrice = Math.round(crop.sellPrice * qualityMult * tillerMult);
  const artisanMult = options.artisan ? 1.4 : 1.0;

  if (options.processing === 'keg') {
    if (crop.id === 'hops') {
      return { unitSellPrice: Math.round(300 * artisanMult), processingUsed: 'keg' };
    }
    if (crop.processingType === 'fruit') {
      return { unitSellPrice: Math.round(crop.sellPrice * 3 * artisanMult), processingUsed: 'keg' };
    }
    if (crop.processingType === 'vegetable') {
      return { unitSellPrice: Math.round(crop.sellPrice * 2.25 * artisanMult), processingUsed: 'keg' };
    }
    return { unitSellPrice: rawPrice, processingUsed: 'raw' };
  }

  if (options.processing === 'jar') {
    if (crop.processingType === 'fruit' || crop.processingType === 'vegetable') {
      return { unitSellPrice: Math.round((crop.sellPrice * 2 + 50) * artisanMult), processingUsed: 'jar' };
    }
    return { unitSellPrice: rawPrice, processingUsed: 'raw' };
  }

  if (options.processing === 'dehydrator') {
    if (crop.processingType === 'fruit') {
      // 5 fruits -> (7.5 * base + 25)g = 1.5 * base + 5 per fruit
      const perFruitBase = crop.sellPrice * 1.5 + 5;
      return { unitSellPrice: Math.round(perFruitBase * artisanMult), processingUsed: 'dehydrator' };
    }
    return { unitSellPrice: rawPrice, processingUsed: 'raw' };
  }

  return { unitSellPrice: rawPrice, processingUsed: 'raw' };
}

export function calculateCropProfit(crop: Crop, options: CropCalcOptions): CropProfitResult {
  const effectiveGrowDays = getEffectiveGrowDays(
    crop.growthDays,
    options.fertilizer,
    options.agriculturist,
  );
  const { unitSellPrice, processingUsed } = getUnitSellPrice(crop, options);

  if (options.season === 'greenhouse') {
    const windowDays = 28;
    let harvests = 0;
    let seedCost = 0;

    if (crop.regrowthDays !== null) {
      // Established perennial greenhouse yield over a 28-day month
      harvests = Math.floor(windowDays / crop.regrowthDays);
      seedCost = 0;
    } else {
      harvests = Math.floor(windowDays / effectiveGrowDays);
      seedCost = harvests * crop.seedPrice;
    }

    const totalYield = Number((harvests * crop.harvestYield).toFixed(2));
    const grossRevenue = Math.round(totalYield * unitSellPrice);
    const netProfit = grossRevenue - seedCost;
    const profitPerDay = Number((netProfit / windowDays).toFixed(1));

    return {
      crop,
      harvests,
      totalYield,
      effectiveGrowDays,
      seedCost,
      grossRevenue,
      netProfit,
      profitPerDay,
      unitSellPrice,
      processingUsed,
    };
  }

  const clampedStartDay = Math.min(28, Math.max(1, options.startDay));
  const daysRemaining = 28 - clampedStartDay;

  let harvests = 0;
  let seedCost = 0;

  if (daysRemaining >= effectiveGrowDays) {
    if (crop.regrowthDays !== null) {
      harvests = 1 + Math.floor((daysRemaining - effectiveGrowDays) / crop.regrowthDays);
      seedCost = crop.seedPrice;
    } else {
      harvests = Math.floor(daysRemaining / effectiveGrowDays);
      seedCost = harvests * crop.seedPrice;
    }
  }

  const totalYield = Number((harvests * crop.harvestYield).toFixed(2));
  const grossRevenue = Math.round(totalYield * unitSellPrice);
  const netProfit = grossRevenue - seedCost;
  const activeDays = Math.max(1, 29 - clampedStartDay);
  const profitPerDay = harvests > 0 ? Number((netProfit / activeDays).toFixed(1)) : 0;

  return {
    crop,
    harvests,
    totalYield,
    effectiveGrowDays,
    seedCost,
    grossRevenue,
    netProfit,
    profitPerDay,
    unitSellPrice,
    processingUsed,
  };
}

export function rankCropsByProfit(crops: Crop[], options: CropCalcOptions): CropProfitResult[] {
  const eligible =
    options.season === 'greenhouse'
      ? crops
      : crops.filter((crop) => crop.seasons.includes(options.season as Exclude<CropCalcOptions['season'], 'greenhouse'>));

  return eligible
    .map((crop) => calculateCropProfit(crop, options))
    .sort((a, b) => b.profitPerDay - a.profitPerDay || b.netProfit - a.netProfit);
}
