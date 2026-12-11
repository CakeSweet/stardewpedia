export type Lang = 'en' | 'pt';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';

export type SectionId =
  | 'calendar'
  | 'villagers'
  | 'bundles'
  | 'mines'
  | 'crops'
  | 'fish'
  | 'powers';

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface Villager {
  id: string;
  name: LocalizedText;
  birthday: {
    season: Season;
    day: number;
  };
  marriageable: boolean;
  location: LocalizedText;
  lovedGifts: LocalizedText[];
  likedGifts: LocalizedText[];
  universalLikeExceptions?: LocalizedText;
  note?: LocalizedText;
}

export interface CalendarFestival {
  id: string;
  season: Season;
  startDay: number;
  endDay: number;
  name: LocalizedText;
  time: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  isNew16?: boolean;
}

export interface BundleItem {
  id: string;
  name: LocalizedText;
  quantity?: number;
  quality?: 'normal' | 'silver' | 'gold';
  source: LocalizedText;
}

export interface Bundle {
  id: string;
  name: LocalizedText;
  requiredCount: number;
  reward: LocalizedText;
  items: BundleItem[];
}

export interface BundleRoom {
  id: string;
  name: LocalizedText;
  reward: LocalizedText;
  bundles: Bundle[];
}

export interface MineMonster {
  id: string;
  name: LocalizedText;
  floors?: LocalizedText;
  hp: string;
  damage: string;
  xp: number;
  drops: LocalizedText[];
  note?: LocalizedText;
}

export interface MineOreEntry {
  name: LocalizedText;
  floors: LocalizedText;
  minFloor?: number;
  maxFloor?: number;
  spriteName?: string;
}

export interface MineZone {
  id: string;
  name: LocalizedText;
  floors: string;
  elevatorFloors: number[];
  oresAndGems: MineOreEntry[];
  summary: LocalizedText;
  monsters: MineMonster[];
  isDangerous?: boolean;
}

export interface Crop {
  id: string;
  name: LocalizedText;
  seasons: Season[];
  seedPrice: number;
  seedSource: LocalizedText;
  growthDays: number;
  regrowthDays: number | null;
  harvestYield: number;
  sellPrice: number;
  kegDays?: number;
  jarDays?: number;
  processingType: 'fruit' | 'vegetable' | 'flower' | 'coffee' | 'tea' | 'special';
  isNew16?: boolean;
}

export type FertilizerType =
  | 'none'
  | 'basic_fert'
  | 'quality_fert'
  | 'deluxe_fert'
  | 'speed_gro'
  | 'deluxe_speed_gro'
  | 'hyper_speed_gro';

export type ProcessingMode = 'raw' | 'keg' | 'jar' | 'dehydrator';

export interface CropCalcOptions {
  season: Season | 'greenhouse';
  startDay: number;
  fertilizer: FertilizerType;
  processing: ProcessingMode;
  tiller: boolean;
  artisan: boolean;
  agriculturist: boolean;
}

export interface CropProfitResult {
  crop: Crop;
  harvests: number;
  totalYield: number;
  effectiveGrowDays: number;
  seedCost: number;
  grossRevenue: number;
  netProfit: number;
  profitPerDay: number;
  unitSellPrice: number;
  processingUsed: ProcessingMode;
}

export type WeatherCondition = 'any' | 'sun' | 'rain';

export interface Fish {
  id: string;
  name: LocalizedText;
  seasons: (Season | 'all')[];
  locations: LocalizedText[];
  time: LocalizedText;
  weather: WeatherCondition;
  difficulty: string;
  basePrice: number;
  bundle?: LocalizedText;
  isLegendary?: boolean;
  isNew16?: boolean;
}

export type SpecialPowerCategory = 'special_item' | 'power_book' | 'mastery';

export interface SpecialPower {
  id: string;
  category: SpecialPowerCategory;
  name: LocalizedText;
  effect: LocalizedText;
  sourceSummary: LocalizedText;
  howToGet: LocalizedText[];
  locationHint?: LocalizedText;
  cost?: LocalizedText;
  isNew16?: boolean;
  iconKey: string;
}
