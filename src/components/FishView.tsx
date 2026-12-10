import { useMemo, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import type { Fish, Lang, Season, WeatherCondition } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { FISH_LIST } from '../data/fish';
import { matchesText } from '../utils/searchFilter';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { GoldCoinIcon, SeasonIcon } from './StardewIcons';
import { FishDetailModal } from './FishDetailModal';

interface FishViewProps {
  lang: Lang;
}

const SEASON_TABS: (Season | 'all')[] = ['all', 'spring', 'summer', 'fall', 'winter'];
const WEATHER_TABS: WeatherCondition[] = ['any', 'sun', 'rain'];

export function FishView({ lang }: FishViewProps) {
  const [season, setSeason] = useState<Season | 'all'>('all');
  const [weather, setWeather] = useState<WeatherCondition>('any');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [legendaryOnly, setLegendaryOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedFish, setSelectedFish] = useState<Fish | null>(null);

  const locationOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const f of FISH_LIST) {
      for (const loc of f.locations) {
        map.set(loc.en, loc[lang]);
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [lang]);

  const filteredFish = FISH_LIST.filter((fish) => {
    if (season !== 'all' && !fish.seasons.includes('all') && !fish.seasons.includes(season)) {
      return false;
    }
    if (weather !== 'any' && fish.weather !== 'any' && fish.weather !== weather) {
      return false;
    }
    if (locationFilter !== 'all' && !fish.locations.some((l) => l.en === locationFilter)) {
      return false;
    }
    if (legendaryOnly && !fish.isLegendary) {
      return false;
    }
    if (
      query.trim() &&
      !matchesText(fish.name, query) &&
      !fish.locations.some((l) => matchesText(l, query))
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="border-b-2 border-[#b47134] pb-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.fish.title, lang)}</h2>
        <p className="text-sm text-[#5c2c0f] mt-1">{t(UI_TEXT.fish.subtitle, lang)}</p>
      </div>

      <section className="stardew-parchment p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
            {SEASON_TABS.map((s) => {
              const active = season === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                      : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                  }`}
                >
                  {s !== 'all' && <SeasonIcon season={s} className="w-4 h-4" />}
                  <span>{t(UI_TEXT.seasons[s], lang)}</span>
                </button>
              );
            })}
          </div>

          <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
            {WEATHER_TABS.map((w) => {
              const active = weather === w;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeather(w)}
                  className={`px-3 py-1.5 font-display text-xs sm:text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                      : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                  }`}
                >
                  {t(UI_TEXT.weather[w], lang)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#6e3410] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'pt' ? 'Filtrar peixe ou local...' : 'Filter fish or location...'}
              aria-label={lang === 'pt' ? 'Filtrar peixe ou local' : 'Filter fish or location'}
              className="w-full pl-9 pr-3 py-1.5 text-sm font-medium bg-[#fff6df] border-2 border-[#783a14] rounded-[4px] text-[#3a1a08] placeholder:text-[#8c5a32] focus:outline-none focus:ring-2 focus:ring-[#4f9932]/50"
            />
          </div>

          <div className="md:col-span-4">
            <select
              aria-label={t(UI_TEXT.fish.locationFilter, lang)}
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-3 py-1.5 text-sm font-medium bg-[#fff6df] border-2 border-[#783a14] rounded-[4px] text-[#3a1a08] focus:outline-none focus:ring-2 focus:ring-[#4f9932]/50"
            >
              <option value="all">{t(UI_TEXT.fish.allLocations, lang)}</option>
              {locationOptions.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#3a1a08] cursor-pointer">
              <input
                type="checkbox"
                checked={legendaryOnly}
                onChange={(e) => setLegendaryOnly(e.target.checked)}
                className="w-4 h-4 accent-[#4f9932] rounded-[2px]"
              />
              <span>{t(UI_TEXT.fish.legendaryOnly, lang)}</span>
            </label>
          </div>
        </div>
      </section>

      {filteredFish.length === 0 ? (
        <div className="stardew-parchment p-8 text-center space-y-3">
          <p className="text-sm font-medium text-[#5c2c0f]">{t(UI_TEXT.noResults, lang)}</p>
          <button
            type="button"
            onClick={() => {
              setSeason('all');
              setWeather('any');
              setLocationFilter('all');
              setLegendaryOnly(false);
              setQuery('');
            }}
            className="stardew-btn-green px-4 py-2 text-sm font-bold cursor-pointer"
          >
            {t(UI_TEXT.clearSearch, lang)}
          </button>
        </div>
      ) : (
        <div className="stardew-parchment overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f2c67e] text-[#3a1a08] text-xs font-bold border-b-2 border-[#9b5523]">
                  <th className="py-3 px-4">{t(UI_TEXT.fish.columns.fish, lang)}</th>
                  <th className="py-3 px-3">{t(UI_TEXT.fish.columns.seasons, lang)}</th>
                  <th className="py-3 px-3">{t(UI_TEXT.fish.columns.locations, lang)}</th>
                  <th className="py-3 px-3">{t(UI_TEXT.fish.columns.time, lang)}</th>
                  <th className="py-3 px-3">{t(UI_TEXT.fish.columns.weather, lang)}</th>
                  <th className="py-3 px-3 text-right">{t(UI_TEXT.fish.columns.difficulty, lang)}</th>
                  <th className="py-3 px-4 text-right">{t(UI_TEXT.fish.columns.price, lang)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9ae6f] bg-[#ffecc6]">
                {filteredFish.map((fish) => (
                  <tr key={fish.id} className="hover:bg-[#f7d89d]">
                    <td className="py-2.5 px-4 align-top">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedFish(fish)}
                          data-sound="fish"
                          aria-label={`${t(UI_TEXT.fish.openMapLabel, lang)}: ${fish.name[lang]}`}
                          className="stardew-slot p-1 shrink-0 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-[#4f9932] focus:outline-none focus:ring-2 focus:ring-[#4f9932]"
                        >
                          <ItemSpriteIcon name={fish.name.en} className="w-5 h-5" />
                        </button>
                        <div>
                          <div className="font-bold text-[#3a1a08] flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedFish(fish)}
                              data-sound="fish"
                              className="inline-flex items-center gap-1 text-left font-bold text-[#3a1a08] hover:text-[#235c1a] hover:underline focus:outline-none focus:underline cursor-pointer"
                            >
                              <span>{fish.name[lang]}</span>
                              <MapPin className="w-3.5 h-3.5 text-[#993d05] shrink-0" aria-hidden="true" />
                            </button>
                            {fish.isLegendary && (
                              <span className="text-[11px] font-bold text-[#993d05]">
                                ★ {lang === 'pt' ? 'Lendário' : 'Legendary'}
                              </span>
                            )}
                            {fish.isNew16 && (
                              <span className="text-[11px] font-bold text-[#235c1a]">1.6</span>
                            )}
                          </div>
                          {fish.bundle && (
                            <div className="text-xs font-medium text-[#235c1a] mt-0.5">
                              {fish.bundle[lang]}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-xs font-medium text-[#5c2c0f] align-top">
                      {fish.seasons.map((s) => t(UI_TEXT.seasons[s], lang)).join(' · ')}
                    </td>
                    <td className="py-2.5 px-3 text-[#3a1a08] align-top">
                      {fish.locations.map((l) => l[lang]).join(' / ')}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs text-[#5c2c0f] tabular-nums whitespace-nowrap align-top">
                      {fish.time[lang]}
                    </td>
                    <td className="py-2.5 px-3 text-xs font-medium text-[#5c2c0f] whitespace-nowrap align-top">
                      {t(UI_TEXT.weather[fish.weather], lang)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-medium tabular-nums text-[#5c2c0f] align-top">
                      {fish.difficulty}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold tabular-nums text-[#8a4d04] align-top">
                      <span className="inline-flex items-center justify-end gap-1">
                        <span>{fish.basePrice}g</span>
                        <GoldCoinIcon className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <FishDetailModal
        fish={selectedFish}
        lang={lang}
        onClose={() => setSelectedFish(null)}
      />
    </div>
  );
}
