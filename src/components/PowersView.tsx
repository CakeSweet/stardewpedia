import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, Search } from 'lucide-react';
import type { Lang, SpecialPower, SpecialPowerCategory } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { SPECIAL_POWERS } from '../data/specialPowers';
import { filterSpecialPowers, getPowerProgressStats } from '../utils/specialPowers';
import { SpecialPowerIcon } from './SpecialPowerIcon';

interface PowersViewProps {
  lang: Lang;
  checkedPowers: Record<string, boolean>;
  onTogglePower: (powerId: string) => void;
  onResetAll: () => void;
  onOpenProfile: (power: SpecialPower) => void;
}

const CATEGORY_TABS: (SpecialPowerCategory | 'all')[] = [
  'all',
  'special_item',
  'power_book',
  'mastery',
];

export function PowersView({
  lang,
  checkedPowers,
  onTogglePower,
  onResetAll,
  onOpenProfile,
}: PowersViewProps) {
  const [category, setCategory] = useState<SpecialPowerCategory | 'all'>('all');
  const [hideCollected, setHideCollected] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [query, setQuery] = useState('');

  const stats = useMemo(
    () => getPowerProgressStats(SPECIAL_POWERS, checkedPowers),
    [checkedPowers],
  );

  const visiblePowers = useMemo(
    () =>
      filterSpecialPowers(SPECIAL_POWERS, checkedPowers, {
        category,
        hideCollected,
        query,
      }),
    [checkedPowers, category, hideCollected, query],
  );

  return (
    <div className="space-y-5">
      {/* Header + Progress Meter */}
      <div className="stardew-parchment p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4">
          <div className="stardew-slot p-2 shrink-0 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16">
            <img
              src="sprites/book_of_stars.png"
              alt=""
              draggable={false}
              aria-hidden="true"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">
              {t(UI_TEXT.powers.title, lang)}
            </h2>
            <p className="text-sm text-[#5c2c0f] mt-1">
              {t(UI_TEXT.powers.subtitle, lang)}
            </p>
          </div>
        </div>

        <div className="w-full md:w-72 space-y-2 shrink-0">
          <div className="flex items-baseline justify-between text-xs font-bold text-[#3a1a08] tabular-nums">
            <span>{t(UI_TEXT.powers.totalProgress, lang)}</span>
            <span className="font-mono">
              {stats.collected}/{stats.total} ({stats.pct}%)
            </span>
          </div>
          <div className="w-full h-3.5 bg-[#cfa061] rounded-[2px] overflow-hidden border-2 border-[#6b3010]">
            <div
              className="h-full bg-[#4f9932] transition-all duration-200"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
          <div className="text-xs text-[#6e3410] font-medium tabular-nums">
            {stats.collected}/{stats.total} {t(UI_TEXT.powers.collectedLabel, lang)}
          </div>
        </div>
      </div>

      {/* Category Filter Tabs + Controls */}
      <section className="stardew-parchment p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
            {CATEGORY_TABS.map((cat) => {
              const active = category === cat;
              const label =
                cat === 'all'
                  ? `${t(UI_TEXT.powers.allFilter, lang)} (${stats.collected}/${stats.total})`
                  : `${t(UI_TEXT.powers.categories[cat], lang)} (${stats.byCategory[cat].collected}/${stats.byCategory[cat].total})`;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 font-display text-xs sm:text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                      : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHideCollected((prev) => !prev)}
              className="stardew-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hideCollected ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{t(UI_TEXT.powers.hideCollected, lang)}</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="stardew-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#8a1e1e] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t(UI_TEXT.powers.resetAll, lang)}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 text-xs font-bold bg-[#b83b3b] text-white border-2 border-[#591313] rounded-[4px] hover:bg-[#992c2c] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t(UI_TEXT.powers.confirmReset, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="stardew-btn px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t(UI_TEXT.powers.cancel, lang)}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#6e3410] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_TEXT.powers.searchPlaceholder, lang)}
            aria-label={t(UI_TEXT.powers.searchPlaceholder, lang)}
            className="w-full pl-9 pr-3 py-1.5 text-sm font-medium bg-[#fff6df] border-2 border-[#783a14] rounded-[4px] text-[#3a1a08] placeholder:text-[#8c5a32] focus:outline-none focus:ring-2 focus:ring-[#4f9932]/50"
          />
        </div>
      </section>

      {/* Powers Grid */}
      {visiblePowers.length === 0 ? (
        <div className="stardew-parchment p-8 text-center space-y-3">
          <p className="text-sm font-bold text-[#235c1a]">
            {hideCollected && !query.trim()
              ? t(UI_TEXT.powers.allCollectedDone, lang)
              : t(UI_TEXT.noResults, lang)}
          </p>
          {(query.trim() || hideCollected || category !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setHideCollected(false);
                setQuery('');
              }}
              className="stardew-btn-green px-4 py-2 text-sm font-bold cursor-pointer"
            >
              {t(UI_TEXT.clearSearch, lang)}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visiblePowers.map((power) => {
            const collected = Boolean(checkedPowers[power.id]);
            return (
              <article
                key={power.id}
                className={`stardew-parchment p-3.5 sm:p-4 flex items-center gap-3 transition-colors ${
                  collected ? 'bg-[#e3f0c4] border-[#4f8439]' : ''
                }`}
              >
                {/* Check Control */}
                <label className="shrink-0 cursor-pointer group p-1 -m-1 flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={collected}
                    data-sound="bundle"
                    aria-label={`${t(UI_TEXT.powers.markCollected, lang)}: ${power.name[lang]}`}
                    onChange={() => onTogglePower(power.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-[4px] flex items-center justify-center border-2 transition-colors ${
                      collected
                        ? 'bg-[#3d7a32] border-[#264f1f] text-white'
                        : 'bg-[#fffdf8] border-[#a87843] group-hover:border-[#6e431a]'
                    }`}
                  >
                    {collected && <Check className="w-4 h-4 stroke-[2.5]" />}
                  </span>
                </label>

                {/* Open Profile Button */}
                <button
                  type="button"
                  data-sound="open"
                  onClick={() => onOpenProfile(power)}
                  aria-label={`${power.name[lang]} — ${t(UI_TEXT.powers.openProfileLabel, lang)}`}
                  className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f9932] rounded-[3px]"
                >
                  <span className="stardew-slot p-1.5 shrink-0 flex items-center justify-center group-hover:ring-2 group-hover:ring-[#4f9932]">
                    <SpecialPowerIcon iconKey={power.iconKey} className="w-8 h-8" />
                  </span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h3
                        className={`font-display text-base font-bold leading-snug group-hover:text-[#235c1a] group-hover:underline ${
                          collected ? 'text-[#235c1a]' : 'text-[#3a1a08]'
                        }`}
                      >
                        {power.name[lang]}
                      </h3>
                      <span
                        className={`text-[11px] font-bold whitespace-nowrap shrink-0 ${
                          collected ? 'text-[#235c1a]' : 'text-[#993d05]'
                        }`}
                      >
                        {collected
                          ? t(UI_TEXT.powers.collectedBadge, lang)
                          : t(UI_TEXT.powers.openProfileLabel, lang)}
                      </span>
                    </div>

                    <p className="text-xs text-[#5c2c0f] line-clamp-2 leading-snug">
                      {power.effect[lang]}
                    </p>

                    <div className="text-[11px] font-medium text-[#7c532c] truncate">
                      {t(UI_TEXT.powers.categories[power.category], lang)}
                      {' · '}
                      {power.sourceSummary[lang]}
                      {power.isNew16 ? ' · 1.6' : ''}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
