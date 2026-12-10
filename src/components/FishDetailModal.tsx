import { useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import type { Fish, Lang } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { getFishMapLocations } from '../data/worldMap';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { GoldCoinIcon, SeasonIcon } from './StardewIcons';
import { StardewValleyMap } from './StardewValleyMap';
import { playStardewSound } from '../utils/stardewSound';

interface FishDetailModalProps {
  fish: Fish | null;
  lang: Lang;
  onClose: () => void;
}

export function FishDetailModal({ fish, lang, onClose }: FishDetailModalProps) {
  useEffect(() => {
    if (!fish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playStardewSound('close');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fish, onClose]);

  const mapSpots = useMemo(() => (fish ? getFishMapLocations(fish) : []), [fish]);

  if (!fish) return null;

  const handleBackdropClose = () => {
    playStardewSound('close');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1c0f06]/65 backdrop-blur-[1px]"
      onClick={handleBackdropClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fish-detail-title"
    >
      <div
        className="stardew-wood-panel w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="stardew-board p-5 sm:p-6 min-h-0 flex-1 overflow-y-auto space-y-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#b47134]">
            <div className="flex items-center gap-4 min-w-0">
              <div className="stardew-slot p-2.5 shrink-0 flex items-center justify-center">
                <ItemSpriteIcon name={fish.name.en} className="w-12 h-12" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="fish-detail-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#3a1a08] leading-tight"
                  >
                    {fish.name[lang]}
                  </h2>
                  {fish.isLegendary && (
                    <span className="text-xs font-bold text-[#993d05]">
                      ★ {lang === 'pt' ? 'Lendário' : 'Legendary'}
                    </span>
                  )}
                  {fish.isNew16 && (
                    <span className="text-xs font-bold text-[#235c1a]">1.6</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#5c2c0f]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    {fish.seasons
                      .filter((s) => s !== 'all')
                      .slice(0, 4)
                      .map((s) => (
                        <SeasonIcon key={s} season={s} className="w-3.5 h-3.5" />
                      ))}
                    <span>
                      {fish.seasons.map((s) => t(UI_TEXT.seasons[s], lang)).join(' · ')}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-bold text-[#8a4d04] inline-flex items-center gap-1 tabular-nums">
                    {fish.basePrice}g
                    <GoldCoinIcon className="w-3.5 h-3.5" />
                  </span>
                </div>

                {fish.bundle && (
                  <div className="text-xs font-bold text-[#235c1a]">
                    {t(UI_TEXT.nav.bundles, lang)}: {fish.bundle[lang]}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-sound="close"
              aria-label={t(UI_TEXT.fish.closeMapLabel, lang)}
              className="stardew-btn p-1.5 text-[#3a1a08] shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Catch Conditions */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5 text-center">
            <div className="stardew-parchment px-1.5 sm:px-3 py-2 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-bold text-[#6e3410] uppercase truncate">
                {t(UI_TEXT.fish.columns.time, lang)}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#3a1a08] mt-0.5 tabular-nums">
                {fish.time[lang]}
              </div>
            </div>
            <div className="stardew-parchment px-1.5 sm:px-3 py-2 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-bold text-[#6e3410] uppercase truncate">
                {t(UI_TEXT.fish.columns.weather, lang)}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#3a1a08] mt-0.5">
                {t(UI_TEXT.weather[fish.weather], lang)}
              </div>
            </div>
            <div className="stardew-parchment px-1.5 sm:px-3 py-2 min-w-0">
              <div className="text-[10px] sm:text-[11px] font-bold text-[#6e3410] uppercase truncate">
                {t(UI_TEXT.fish.columns.difficulty, lang)}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#3a1a08] mt-0.5 tabular-nums">
                {fish.difficulty}
              </div>
            </div>
          </div>

          {/* Interactive Catch Locations Map */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#235c1a] uppercase tracking-wide">
              {t(UI_TEXT.fish.interactiveMapLabel, lang)}
            </h3>
            <StardewValleyMap
              lang={lang}
              mode="fish"
              spots={mapSpots}
              fishNameEn={fish.name.en}
              fishNameLocalized={fish.name[lang]}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
