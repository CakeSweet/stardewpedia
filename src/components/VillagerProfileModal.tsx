import { useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import type { Lang, Villager } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { UNIVERSAL_LOVES } from '../data/villagers';
import {
  doesVillagerGoToDesert,
  getVillagerScheduleSpots,
} from '../data/worldMap';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { NpcPortrait } from './NpcPortrait';
import { SeasonIcon } from './StardewIcons';
import { StardewValleyMap } from './StardewValleyMap';
import { playStardewSound } from '../utils/stardewSound';

interface VillagerProfileModalProps {
  villager: Villager | null;
  lang: Lang;
  busBundleCompleted?: boolean;
  onClose: () => void;
}

export function VillagerProfileModal({
  villager,
  lang,
  busBundleCompleted = false,
  onClose,
}: VillagerProfileModalProps) {
  useEffect(() => {
    if (!villager) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playStardewSound('close');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [villager, onClose]);

  const scheduleSpots = useMemo(
    () => (villager ? getVillagerScheduleSpots(villager, busBundleCompleted) : []),
    [villager, busBundleCompleted],
  );
  const mapSpots = useMemo(() => scheduleSpots.map((s) => s.spot), [scheduleSpots]);
  const goesToDesert = useMemo(
    () => (villager ? doesVillagerGoToDesert(villager) : false),
    [villager],
  );

  if (!villager) return null;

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
      aria-labelledby="villager-profile-title"
    >
      <div
        className="stardew-wood-panel w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="stardew-board p-5 sm:p-6 min-h-0 flex-1 overflow-y-auto space-y-5">
          {/* Header with Portrait, Name, Birthday, Location & Close */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#b47134]">
            <div className="flex items-center gap-4 min-w-0">
              <NpcPortrait villagerId={villager.id} name={villager.name[lang]} size="lg" />
              <div className="min-w-0 space-y-1">
                <h2
                  id="villager-profile-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#3a1a08] leading-tight"
                >
                  {villager.name[lang]}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5c2c0f] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <SeasonIcon season={villager.birthday.season} className="w-4 h-4" />
                    <span>
                      {t(UI_TEXT.seasons[villager.birthday.season], lang)} {villager.birthday.day}
                    </span>
                  </span>
                  {villager.marriageable && (
                    <span className="text-[#9e3333] font-semibold">
                      ♥ {t(UI_TEXT.villagers.marriageableTag, lang)}
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#6e3410]">
                  {t(UI_TEXT.villagers.locationLabel, lang)}: {villager.location[lang]}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-sound="close"
              aria-label={t(UI_TEXT.villagers.closeProfileLabel, lang)}
              className="stardew-btn p-1.5 text-[#3a1a08] shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Location Map */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#993d05] uppercase tracking-wide">
              {t(UI_TEXT.villagers.interactiveMapLabel, lang)}
            </h3>
            <StardewValleyMap
              lang={lang}
              mode="villager"
              spots={mapSpots}
              villagerScheduleSpots={scheduleSpots}
              busBundleCompleted={busBundleCompleted}
              goesToDesert={goesToDesert}
              villagerId={villager.id}
              villagerName={villager.name[lang]}
            />
          </section>

          {/* Loved Gifts */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#235c1a] uppercase tracking-wide">
              ♥ {t(UI_TEXT.villagers.lovedGiftsLabel, lang)}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {villager.lovedGifts.map((gift) => (
                <div
                  key={gift.en}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[3px] bg-[#ffecc6] border-2 border-[#b47134]"
                >
                  <div className="stardew-slot p-1 shrink-0 flex items-center justify-center">
                    <ItemSpriteIcon name={gift.en} className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-[#3a1a08] leading-snug">
                    {gift[lang]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Specific Liked Gifts */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#7c4d18] uppercase tracking-wide">
              {t(UI_TEXT.villagers.likedGiftsLabel, lang)}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {villager.likedGifts.map((gift) => (
                <div
                  key={gift.en}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[3px] bg-[#f7d89d] border-2 border-[#b47134]"
                >
                  <div className="stardew-slot p-1 shrink-0 flex items-center justify-center">
                    <ItemSpriteIcon name={gift.en} className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-[#3a1a08] leading-snug">{gift[lang]}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Universal Exceptions & Notes */}
          {villager.universalLikeExceptions && (
            <div className="rounded-[3px] bg-[#f2ca82] border-2 border-[#9b5523] px-3.5 py-2.5 space-y-1">
              <div className="font-display text-xs font-bold text-[#8a2e0d]">
                {t(UI_TEXT.villagers.universalExceptionsLabel, lang)}
              </div>
              <p className="text-sm text-[#3a1a08]">{villager.universalLikeExceptions[lang]}</p>
            </div>
          )}

          {villager.note && (
            <p className="text-xs text-[#6e3410] bg-[#ffecc6] border-2 border-[#b47134] rounded-[3px] px-3 py-2">
              {villager.note[lang]}
            </p>
          )}

          {/* Universal Reference Footer */}
          <div className="pt-3 border-t-2 border-[#c88d4c] space-y-2 text-xs text-[#5c2c0f]">
            <div>
              <span className="font-bold text-[#235c1a]">
                {t(UI_TEXT.villagers.universalLovesTitle, lang)}:{' '}
              </span>
              <span>{UNIVERSAL_LOVES.map((u) => u[lang]).join(' · ')}</span>
            </div>
            <div>
              <span className="font-bold text-[#7c4d18]">
                {t(UI_TEXT.villagers.universalLikesTitle, lang)}:{' '}
              </span>
              <span>{t(UI_TEXT.villagers.universalLikesNote, lang)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
