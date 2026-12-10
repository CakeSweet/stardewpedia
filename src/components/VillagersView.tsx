import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Lang, Villager } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { UNIVERSAL_LOVES, VILLAGERS } from '../data/villagers';
import { matchesText } from '../utils/searchFilter';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { NpcPortrait } from './NpcPortrait';
import { SeasonIcon } from './StardewIcons';

interface VillagersViewProps {
  lang: Lang;
  highlightedVillagerId?: string | null;
  onOpenProfile: (villager: Villager) => void;
}

type VillagerFilter = 'all' | 'marriage' | 'townsfolk';

export function VillagersView({ lang, highlightedVillagerId, onOpenProfile }: VillagersViewProps) {
  const [filter, setFilter] = useState<VillagerFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = VILLAGERS.filter((v) => {
    if (filter === 'marriage' && !v.marriageable) return false;
    if (filter === 'townsfolk' && v.marriageable) return false;
    if (!query.trim()) return true;
    return (
      matchesText(v.name, query) ||
      matchesText(v.location, query) ||
      v.lovedGifts.some((g) => matchesText(g, query)) ||
      v.likedGifts.some((g) => matchesText(g, query))
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b-2 border-[#b47134] pb-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.villagers.title, lang)}</h2>
          <p className="text-sm text-[#5c2c0f] mt-1">{t(UI_TEXT.villagers.subtitle, lang)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="stardew-tray flex flex-wrap items-center gap-1 p-1 max-w-full">
            {(
              [
                ['all', UI_TEXT.villagers.allFilter],
                ['marriage', UI_TEXT.villagers.marriageFilter],
                ['townsfolk', UI_TEXT.villagers.nonMarriageFilter],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === key
                    ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                    : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                }`}
              >
                {t(label, lang)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Universal Loves & Likes Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="stardew-parchment p-4 sm:p-5 space-y-2.5">
          <h3 className="text-base font-bold text-[#2f6b27]">
            ♥ {t(UI_TEXT.villagers.universalLovesTitle, lang)}
          </h3>
          <p className="text-xs text-[#5c3d24] leading-relaxed">
            {t(UI_TEXT.villagers.universalLovesNote, lang)}
          </p>
          <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-[#2d180a]">
            {UNIVERSAL_LOVES.map((item) => (
              <div key={item.en} className="flex items-start gap-2">
                <span className="stardew-slot p-0.5 rounded shrink-0 flex items-center justify-center mt-0.5">
                  <ItemSpriteIcon name={item.en} className="w-4 h-4" />
                </span>
                <span className="leading-snug">{item[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="stardew-parchment p-4 sm:p-5 space-y-2">
          <h3 className="text-base font-bold text-[#7c4d18]">
            {t(UI_TEXT.villagers.universalLikesTitle, lang)}
          </h3>
          <p className="text-xs text-[#4a2e16] leading-relaxed">
            {t(UI_TEXT.villagers.universalLikesNote, lang)}
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[#783c17] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(UI_TEXT.villagers.searchVillager, lang)}
          aria-label={t(UI_TEXT.villagers.searchVillager, lang)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-[#ffecc6] border-2 border-[#783a14] rounded-[3px] text-[#3a1a08] placeholder:text-[#8a552b] focus:outline-none focus:ring-2 focus:ring-[#4f9932]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="stardew-parchment p-8 text-center space-y-3">
          <p className="text-sm text-[#5c2c0f]">{t(UI_TEXT.noResults, lang)}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="stardew-btn-green px-4 py-2 font-display text-sm font-bold cursor-pointer"
          >
            {t(UI_TEXT.clearSearch, lang)}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((villager) => {
            const isHighlighted = highlightedVillagerId === villager.id;
            return (
              <article
                key={villager.id}
                className={`stardew-parchment p-4 flex flex-col justify-between transition-colors ${
                  isHighlighted ? 'ring-2 ring-[#4f9932] bg-[#f1f6cd]' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#dfc8a2]">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenProfile(villager)}
                        data-sound="open"
                        aria-label={`${t(UI_TEXT.villagers.openProfileLabel, lang)}: ${villager.name[lang]}`}
                        className="shrink-0 cursor-pointer rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d7a32]"
                      >
                        <NpcPortrait villagerId={villager.id} name={villager.name[lang]} size="md" />
                      </button>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-[#2d180a] leading-tight">
                          <button
                            type="button"
                            onClick={() => onOpenProfile(villager)}
                            data-sound="open"
                            className="text-left hover:text-[#2f6b27] hover:underline focus:outline-none focus:underline cursor-pointer"
                          >
                            {villager.name[lang]}
                          </button>
                        </h3>
                        <div className="text-xs text-[#6b4829] mt-0.5 truncate">
                          {villager.location[lang]}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-0.5 shrink-0">
                      <div className="flex items-center gap-1 text-xs font-medium text-[#5c3d24] whitespace-nowrap tabular-nums">
                        <SeasonIcon season={villager.birthday.season} className="w-3.5 h-3.5" />
                        <span>
                          {t(UI_TEXT.seasons[villager.birthday.season], lang)} {villager.birthday.day}
                        </span>
                      </div>
                      {villager.marriageable && (
                        <span className="text-[11px] text-[#9e3333] font-semibold">
                          ♥ {t(UI_TEXT.villagers.marriageableTag, lang)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Loved Gifts with sprite icons */}
                  <div className="mt-3">
                    <div className="text-xs font-bold text-[#2f6b27] mb-1.5">
                      {t(UI_TEXT.villagers.lovedGiftsLabel, lang)}
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {villager.lovedGifts.map((g) => (
                        <span
                          key={g.en}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#2d180a]"
                        >
                          <span className="stardew-slot p-0.5 rounded inline-flex items-center justify-center shrink-0">
                            <ItemSpriteIcon name={g.en} className="w-4 h-4" />
                          </span>
                          <span>{g[lang]}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Liked Gifts preview */}
                  <div className="mt-3 pt-2.5 border-t border-[#ebd9b9]">
                    <div className="text-xs font-semibold text-[#7c4d18] mb-1.5">
                      {t(UI_TEXT.villagers.likedGiftsLabel, lang)}
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {villager.likedGifts.slice(0, 3).map((g) => (
                        <span
                          key={g.en}
                          className="inline-flex items-center gap-1 text-xs text-[#4a2e16]"
                        >
                          <span className="stardew-slot p-0.5 rounded inline-flex items-center justify-center shrink-0">
                            <ItemSpriteIcon name={g.en} className="w-3.5 h-3.5" />
                          </span>
                          <span>{g[lang]}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-[#e8d5b2] flex items-center justify-between gap-2">
                  {villager.note ? (
                    <p className="text-[11px] text-[#8a4718] line-clamp-1">{villager.note[lang]}</p>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProfile(villager)}
                    data-sound="open"
                    className="text-xs font-bold text-[#2f6b27] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t(UI_TEXT.villagers.openProfileLabel, lang)} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
