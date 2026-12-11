import { useEffect, useMemo, useState } from 'react';
import { Search, Volume2, VolumeX } from 'lucide-react';
import type { Fish, Lang, SectionId, SpecialPower, Villager } from './types/stardew';
import { UI_TEXT, t } from './data/i18n';
import { BUNDLE_ROOMS } from './data/bundles';
import { VILLAGERS } from './data/villagers';
import { FISH_LIST } from './data/fish';
import { SPECIAL_POWERS } from './data/specialPowers';
import { globalSearchAlmanac } from './utils/searchFilter';
import {
  isSoundEnabled,
  playStardewSound,
  setSoundEnabled,
  type StardewSoundKind,
} from './utils/stardewSound';
import { CalendarView } from './components/CalendarView';
import { VillagersView } from './components/VillagersView';
import { VillagerProfileModal } from './components/VillagerProfileModal';
import { BundlesView } from './components/BundlesView';
import { MinesView } from './components/MinesView';
import { CropsView } from './components/CropsView';
import { FishView } from './components/FishView';
import { FishDetailModal } from './components/FishDetailModal';
import { PowersView } from './components/PowersView';
import { PowerDetailModal } from './components/PowerDetailModal';

const STORAGE_LANG_KEY = 'stardew-almanac-165-lang';
const STORAGE_BUNDLES_KEY = 'stardew-almanac-165-bundles';
const STORAGE_POWERS_KEY = 'stardew-almanac-165-powers';

const NAV_ITEMS: { id: SectionId; sprite: string }[] = [
  { id: 'calendar', sprite: 'sprites/ui_calendar.png' },
  { id: 'villagers', sprite: 'sprites/ui_bouquet.png' },
  { id: 'bundles', sprite: 'sprites/ui_bundle.png' },
  { id: 'mines', sprite: 'sprites/ui_pickaxe.png' },
  { id: 'crops', sprite: 'sprites/parsnip.png' },
  { id: 'fish', sprite: 'sprites/ui_rod.png' },
  { id: 'powers', sprite: 'sprites/book_of_stars.png' },
];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'pt' ? 'pt' : 'en';
    } catch {
      return 'en';
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('calendar');
  const [highlightedVillagerId, setHighlightedVillagerId] = useState<string | null>(null);
  const [selectedProfileVillager, setSelectedProfileVillager] = useState<Villager | null>(null);
  const [selectedProfileFish, setSelectedProfileFish] = useState<Fish | null>(null);
  const [selectedProfilePower, setSelectedProfilePower] = useState<SpecialPower | null>(null);
  const [globalQuery, setGlobalQuery] = useState('');
  const [bannerImgError, setBannerImgError] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const [checkedBundleItems, setCheckedBundleItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BUNDLES_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [checkedPowers, setCheckedPowers] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_POWERS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BUNDLES_KEY, JSON.stringify(checkedBundleItems));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedBundleItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_POWERS_KEY, JSON.stringify(checkedPowers));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedPowers]);

  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const control = target.closest(
        'button, select, input[type="checkbox"]',
      ) as HTMLElement | null;
      if (!control || (control as HTMLButtonElement | HTMLInputElement).disabled) return;
      const soundAttr = control.dataset.sound;
      if (soundAttr === 'none') return;
      const validSounds: StardewSoundKind[] = [
        'select',
        'tab',
        'open',
        'close',
        'bundle',
        'fish',
      ];
      const kind: StardewSoundKind = validSounds.includes(soundAttr as StardewSoundKind)
        ? (soundAttr as StardewSoundKind)
        : 'select';
      playStardewSound(kind);
    };

    document.addEventListener('click', onGlobalClick, true);
    return () => document.removeEventListener('click', onGlobalClick, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = Number(e.key) - 1;
      if (!Number.isNaN(idx) && idx >= 0 && idx < NAV_ITEMS.length) {
        playStardewSound('tab');
        setActiveSection(NAV_ITEMS[idx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allBundles = useMemo(() => BUNDLE_ROOMS.flatMap((r) => r.bundles), []);
  const completedBundlesCount = useMemo(
    () =>
      allBundles.filter(
        (b) => b.items.filter((i) => checkedBundleItems[i.id]).length >= b.requiredCount,
      ).length,
    [allBundles, checkedBundleItems],
  );

  const searchHits = useMemo(
    () => globalSearchAlmanac(globalQuery, lang),
    [globalQuery, lang],
  );

  const handleToggleBundleItem = (itemId: string) => {
    setCheckedBundleItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleResetBundles = () => {
    setCheckedBundleItems({});
  };

  const handleTogglePower = (powerId: string) => {
    setCheckedPowers((prev) => ({
      ...prev,
      [powerId]: !prev[powerId],
    }));
  };

  const handleResetPowers = () => {
    setCheckedPowers({});
  };

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    if (section !== 'villagers') {
      setHighlightedVillagerId(null);
    }
  };

  const handleSelectSearchHit = (hit: (typeof searchHits)[number]) => {
    setActiveSection(hit.section);
    if (hit.section === 'villagers') {
      const vid = hit.id.slice('villager-'.length);
      setHighlightedVillagerId(vid);
      const found = VILLAGERS.find((v) => v.id === vid);
      if (found) setSelectedProfileVillager(found);
    } else if (hit.section === 'fish') {
      const fid = hit.id.slice('fish-'.length);
      const found = FISH_LIST.find((f) => f.id === fid);
      if (found) setSelectedProfileFish(found);
    } else if (hit.section === 'powers') {
      const pid = hit.id.slice('power-'.length);
      const found = SPECIAL_POWERS.find((p) => p.id === pid);
      if (found) setSelectedProfilePower(found);
    }
    setGlobalQuery('');
  };

  return (
    <div className="min-h-screen stardew-backdrop text-[#3a1a08] py-4 sm:py-6 px-2.5 sm:px-5 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Stardew Wooden Sign / HUD Strip */}
        <header className="stardew-wood-panel mb-4 relative z-40">
          <div className="relative rounded-[3px] border-2 border-[#5b290f] bg-[#436835]">
            {!bannerImgError && (
              <div className="absolute inset-0 overflow-hidden rounded-[2px]">
                <img
                  src="src/assets/images/valley_almanac_banner_1796833309183.jpg"
                  alt={t(UI_TEXT.appTitle, lang)}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgError(true)}
                  className="w-full h-full object-cover object-center opacity-45"
                />
              </div>
            )}
            <div className="relative z-10 bg-gradient-to-r from-[#2c1507]/90 via-[#381b09]/75 to-[#2c1507]/85 px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Brand Title */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="stardew-slot p-1.5 shrink-0 flex items-center justify-center">
                  <img
                    src="sprites/stardrop_tea.png"
                    alt=""
                    draggable={false}
                    aria-hidden="true"
                    className="w-7 h-7 object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </span>
                <div className="min-w-0">
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-[#ffe6a3] tracking-wide drop-shadow-[0_2px_0_#240f03] leading-none">
                    {t(UI_TEXT.appTitle, lang)}
                  </h1>
                  <p className="text-xs font-mono text-[#f4c77b] mt-1">
                    {t(UI_TEXT.versionLabel, lang)}
                  </p>
                </div>
              </div>

              {/* Search + Bundles Counter + EN/PT-BR Switcher */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 md:max-w-2xl md:justify-end">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#783c17] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={globalQuery}
                    onChange={(e) => setGlobalQuery(e.target.value)}
                    placeholder={t(UI_TEXT.searchPlaceholder, lang)}
                    aria-label={t(UI_TEXT.searchPlaceholder, lang)}
                    className="w-full pl-9 pr-3 py-1.5 text-sm bg-[#ffecc6] border-2 border-[#6b3010] rounded-[3px] text-[#3a1a08] placeholder:text-[#8a552b] focus:outline-none focus:ring-2 focus:ring-[#f4be6a]"
                  />

                  {globalQuery.trim().length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#ffecc6] border-2 border-[#5b290f] rounded-[4px] shadow-xl z-40 max-h-80 overflow-y-auto divide-y divide-[#dfb97a]">
                      {searchHits.length === 0 ? (
                        <div className="p-4 text-xs text-[#6b3b18]">{t(UI_TEXT.noResults, lang)}</div>
                      ) : (
                        searchHits.map((hit) => (
                          <button
                            key={hit.id}
                            type="button"
                            data-sound={
                              hit.section === 'fish'
                                ? 'fish'
                                : hit.section === 'villagers' || hit.section === 'powers'
                                  ? 'open'
                                  : undefined
                            }
                            onClick={() => handleSelectSearchHit(hit)}
                            className="w-full text-left px-4 py-2.5 hover:bg-[#f6d699] flex items-baseline justify-between gap-3 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#3a1a08] truncate">
                                {hit.title}
                              </div>
                              <div className="text-xs text-[#733f18] truncate">{hit.subtitle}</div>
                            </div>
                            <span className="font-display text-xs font-bold text-[#2f6b27] whitespace-nowrap shrink-0">
                              {t(UI_TEXT.nav[hit.section], lang)}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>

                {/* Bundle Counter Quick Button */}
                <button
                  type="button"
                  onClick={() => handleNavigate('bundles')}
                  title={t(UI_TEXT.bundles.totalProgress, lang)}
                  className="stardew-btn px-2.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                >
                  <img
                    src="sprites/ui_bundle.png"
                    alt=""
                    draggable={false}
                    aria-hidden="true"
                    className="w-4 h-4 object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                  <span className="font-mono">
                    {completedBundlesCount}/{allBundles.length}
                  </span>
                </button>

                {/* Sound Effects Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !soundOn;
                    setSoundEnabled(next);
                    setSoundOn(next);
                    if (next) {
                      playStardewSound('bundle');
                    }
                  }}
                  data-sound="none"
                  aria-pressed={soundOn}
                  aria-label={soundOn ? t(UI_TEXT.sound.mute, lang) : t(UI_TEXT.sound.unmute, lang)}
                  title={soundOn ? t(UI_TEXT.sound.mute, lang) : t(UI_TEXT.sound.unmute, lang)}
                  className={`stardew-btn p-1.5 inline-flex items-center justify-center shrink-0 cursor-pointer ${
                    soundOn ? 'text-[#235c1a]' : 'text-[#8a4718] opacity-75'
                  }`}
                >
                  {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {/* Language Switcher */}
                <div
                  role="group"
                  aria-label="Language"
                  className="stardew-tray p-0.5 flex items-center gap-1 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 text-xs font-display font-bold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#4f9932] text-white border border-[#264d16]'
                        : 'text-[#3a1a08] hover:bg-[#eab26d]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('pt')}
                    className={`px-2.5 py-1 text-xs font-display font-bold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'pt'
                        ? 'bg-[#4f9932] text-white border border-[#264d16]'
                        : 'text-[#3a1a08] hover:bg-[#eab26d]'
                    }`}
                  >
                    PT-BR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Stardew Valley In-Game Top Menu Tabs */}
        <nav
          aria-label="Main Navigation"
          className="px-2 sm:px-4 grid grid-cols-3 sm:flex sm:flex-wrap items-end gap-1.5 relative z-10 -mb-[5px]"
        >
          {NAV_ITEMS.map((item, idx) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-sound="tab"
                onClick={() => handleNavigate(item.id)}
                className={`last:col-span-3 sm:last:col-span-1 flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2 sm:py-2.5 font-display text-sm sm:text-base font-bold rounded-t-[5px] border-t-3 border-l-3 border-r-3 transition-transform whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#fbe1ad] text-[#3a1a08] border-[#3c1907] pb-3 translate-y-[2px] shadow-[inset_2px_2px_0_#fff4d6]'
                    : 'bg-[#d89348] text-[#3a1a08] border-[#4e220b] hover:bg-[#e7a75e] mb-[3px] shadow-[inset_2px_2px_0_#f2be78,inset_-2px_0_0_#a65d22]'
                }`}
              >
                <img
                  src={item.sprite}
                  alt=""
                  draggable={false}
                  aria-hidden="true"
                  className="w-5 h-5 object-contain shrink-0"
                  style={{ imageRendering: 'pixelated' }}
                />
                <span>{t(UI_TEXT.nav[item.id], lang)}</span>
                <span className="hidden lg:inline font-mono text-[11px] opacity-55 tabular-nums">
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Main Stardew Wooden Frame Wrapping Golden Parchment Board */}
        <div className="stardew-wood-panel">
          <main className="stardew-board p-4 sm:p-6 lg:p-7 min-h-[70vh]">
            {activeSection === 'calendar' && (
              <CalendarView
                lang={lang}
                onOpenProfile={(villager) => setSelectedProfileVillager(villager)}
              />
            )}

            {activeSection === 'villagers' && (
              <VillagersView
                lang={lang}
                highlightedVillagerId={highlightedVillagerId}
                onOpenProfile={(villager) => setSelectedProfileVillager(villager)}
              />
            )}

            {activeSection === 'bundles' && (
              <BundlesView
                lang={lang}
                checkedItems={checkedBundleItems}
                onToggleItem={handleToggleBundleItem}
                onResetAll={handleResetBundles}
              />
            )}

            {activeSection === 'mines' && <MinesView lang={lang} />}

            {activeSection === 'crops' && <CropsView lang={lang} />}

            {activeSection === 'fish' && (
              <FishView
                lang={lang}
                onOpenProfile={(fish) => setSelectedProfileFish(fish)}
              />
            )}

            {activeSection === 'powers' && (
              <PowersView
                lang={lang}
                checkedPowers={checkedPowers}
                onTogglePower={handleTogglePower}
                onResetAll={handleResetPowers}
                onOpenProfile={(power) => setSelectedProfilePower(power)}
              />
            )}
          </main>
        </div>
      </div>

      <VillagerProfileModal
        villager={selectedProfileVillager}
        lang={lang}
        onClose={() => setSelectedProfileVillager(null)}
      />

      <FishDetailModal
        fish={selectedProfileFish}
        lang={lang}
        onClose={() => setSelectedProfileFish(null)}
      />

      <PowerDetailModal
        power={selectedProfilePower}
        lang={lang}
        isCollected={selectedProfilePower ? Boolean(checkedPowers[selectedProfilePower.id]) : false}
        onToggleCollected={handleTogglePower}
        onClose={() => setSelectedProfilePower(null)}
      />
    </div>
  );
}
