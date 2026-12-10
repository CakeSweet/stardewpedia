import { useMemo, useState } from 'react';
import type { CropCalcOptions, FertilizerType, Lang, ProcessingMode, Season } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { CROPS } from '../data/crops';
import { rankCropsByProfit } from '../utils/cropCalculator';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { GoldCoinIcon, SeasonIcon } from './StardewIcons';

interface CropsViewProps {
  lang: Lang;
}

const SEASON_OPTIONS: (Season | 'greenhouse')[] = ['spring', 'summer', 'fall', 'winter', 'greenhouse'];
const PROCESSING_OPTIONS: ProcessingMode[] = ['raw', 'keg', 'jar', 'dehydrator'];
const FERTILIZER_OPTIONS: FertilizerType[] = [
  'none',
  'basic_fert',
  'quality_fert',
  'deluxe_fert',
  'speed_gro',
  'deluxe_speed_gro',
  'hyper_speed_gro',
];

export function CropsView({ lang }: CropsViewProps) {
  const [options, setOptions] = useState<CropCalcOptions>({
    season: 'spring',
    startDay: 1,
    fertilizer: 'none',
    processing: 'raw',
    tiller: false,
    artisan: false,
    agriculturist: false,
  });

  const rankedCrops = useMemo(() => rankCropsByProfit(CROPS, options), [options]);

  return (
    <div className="space-y-5">
      <div className="border-b-2 border-[#b47134] pb-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.crops.title, lang)}</h2>
        <p className="text-sm text-[#5c2c0f] mt-1">{t(UI_TEXT.crops.subtitle, lang)}</p>
      </div>

      <section className="stardew-parchment p-4 sm:p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#5c2c0f] block">
              {t(UI_TEXT.crops.seasonLabel, lang)}
            </span>
            <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
              {SEASON_OPTIONS.map((s) => {
                const active = options.season === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, season: s }))}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                        : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                    }`}
                  >
                    {s !== 'greenhouse' && <SeasonIcon season={s} className="w-4 h-4" />}
                    <span>{t(UI_TEXT.seasons[s], lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:w-[440px]">
            <div>
              <label
                htmlFor="crop-start-day"
                className="block text-xs font-bold text-[#5c2c0f] mb-1.5"
              >
                {t(UI_TEXT.crops.startDayLabel, lang)}{' '}
                <span className="font-mono tabular-nums text-[#3a1a08]">
                  ({options.season === 'greenhouse' ? '28d' : `${options.startDay}/28`})
                </span>
              </label>
              <input
                id="crop-start-day"
                type="range"
                min={1}
                max={27}
                disabled={options.season === 'greenhouse'}
                value={options.startDay}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, startDay: Number(e.target.value) }))
                }
                className="w-full accent-[#4f9932] disabled:opacity-40 cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="crop-fertilizer"
                className="block text-xs font-bold text-[#5c2c0f] mb-1.5"
              >
                {t(UI_TEXT.crops.fertilizerLabel, lang)}
              </label>
              <select
                id="crop-fertilizer"
                value={options.fertilizer}
                onChange={(e) =>
                  setOptions((prev) => ({
                    ...prev,
                    fertilizer: e.target.value as FertilizerType,
                  }))
                }
                className="w-full px-3 py-1.5 text-sm font-medium bg-[#fff6df] border-2 border-[#783a14] rounded-[4px] text-[#3a1a08] focus:outline-none focus:ring-2 focus:ring-[#4f9932]/50"
              >
                {FERTILIZER_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {t(UI_TEXT.crops.fertilizers[f], lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-3 border-t-2 border-[#c88d4c]">
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#5c2c0f] block">
              {t(UI_TEXT.crops.processingLabel, lang)}
            </span>
            <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
              {PROCESSING_OPTIONS.map((mode) => {
                const active = options.processing === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, processing: mode }))}
                    className={`px-3 py-1.5 font-display text-xs sm:text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                        : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                    }`}
                  >
                    {t(UI_TEXT.crops.processingModes[mode], lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#3a1a08] cursor-pointer">
              <input
                type="checkbox"
                checked={options.tiller}
                onChange={(e) => setOptions((prev) => ({ ...prev, tiller: e.target.checked }))}
                className="w-4 h-4 accent-[#4f9932] rounded-[2px]"
              />
              <span>{t(UI_TEXT.crops.tiller, lang)}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#3a1a08] cursor-pointer">
              <input
                type="checkbox"
                checked={options.artisan}
                onChange={(e) => setOptions((prev) => ({ ...prev, artisan: e.target.checked }))}
                className="w-4 h-4 accent-[#4f9932] rounded-[2px]"
              />
              <span>{t(UI_TEXT.crops.artisan, lang)}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#3a1a08] cursor-pointer">
              <input
                type="checkbox"
                checked={options.agriculturist}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, agriculturist: e.target.checked }))
                }
                className="w-4 h-4 accent-[#4f9932] rounded-[2px]"
              />
              <span>{t(UI_TEXT.crops.agriculturist, lang)}</span>
            </label>
          </div>
        </div>

        {options.processing === 'dehydrator' && (
          <p className="text-xs font-medium text-[#5c2c0f] bg-[#f2ca82] px-3 py-2 rounded-[4px] border-2 border-[#9b5523]">
            {t(UI_TEXT.crops.dehydratorNote, lang)}
          </p>
        )}
      </section>

      <div className="stardew-parchment overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#f2c67e] text-[#3a1a08] text-xs font-bold border-b-2 border-[#9b5523]">
                <th className="py-3 px-4">{t(UI_TEXT.crops.columns.crop, lang)}</th>
                <th className="py-3 px-3 text-right">{t(UI_TEXT.crops.columns.grow, lang)}</th>
                <th className="py-3 px-3 text-right">{t(UI_TEXT.crops.columns.harvests, lang)}</th>
                <th className="py-3 px-3 text-right">{t(UI_TEXT.crops.columns.seedCost, lang)}</th>
                <th className="py-3 px-3 text-right">{t(UI_TEXT.crops.columns.unitSell, lang)}</th>
                <th className="py-3 px-3 text-right">{t(UI_TEXT.crops.columns.netProfit, lang)}</th>
                <th className="py-3 px-4 text-right">{t(UI_TEXT.crops.columns.goldPerDay, lang)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d9ae6f] bg-[#ffecc6]">
              {rankedCrops.map((row) => {
                const isZero = row.harvests === 0;
                return (
                  <tr
                    key={row.crop.id}
                    className={`hover:bg-[#f7d89d] ${isZero ? 'opacity-50' : ''}`}
                  >
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="stardew-slot p-1 shrink-0 flex items-center justify-center">
                          <ItemSpriteIcon name={row.crop.name.en} className="w-5 h-5" />
                        </span>
                        <div>
                          <div className="font-bold text-[#3a1a08]">
                            {row.crop.name[lang]}
                            {row.crop.isNew16 && (
                              <span className="ml-2 text-[11px] font-bold text-[#235c1a]">1.6</span>
                            )}
                          </div>
                          <div className="text-xs text-[#6e3410]">
                            {row.crop.seedSource[lang]}
                            {row.crop.harvestYield > 1 &&
                              ` · ×${row.crop.harvestYield}`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#5c2c0f] whitespace-nowrap">
                      {row.effectiveGrowDays}d
                      {row.crop.regrowthDays ? ` / ${row.crop.regrowthDays}d` : ''}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-medium tabular-nums text-[#3a1a08]">
                      {row.harvests}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#6e3410]">
                      {row.seedCost}g
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#5c2c0f]">
                      {row.unitSellPrice}g
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-mono font-bold tabular-nums ${
                        row.netProfit > 0 ? 'text-[#235c1a]' : 'text-[#8e2424]'
                      }`}
                    >
                      {row.netProfit.toLocaleString()}g
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold tabular-nums text-[#8a4d04]">
                      <span className="inline-flex items-center justify-end gap-1">
                        <span>{row.profitPerDay.toFixed(1)}g/d</span>
                        <GoldCoinIcon className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
