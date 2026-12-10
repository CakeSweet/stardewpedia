import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, Compass, MapPin, Sun, ZoomIn, ZoomOut } from 'lucide-react';
import type { Lang } from '../types/stardew';
import {
  MAP_REGION_LABELS,
  MAP_SPOTS,
  type MapLayer,
  type MapLocationSpot,
  type VillagerMapSpotEntry,
} from '../data/worldMap';
import { getSpritePath } from '../data/sprites';
import { ItemSpriteIcon } from './ItemSpriteIcon';

interface StardewValleyMapProps {
  lang: Lang;
  mode: 'villager' | 'fish';
  spots: MapLocationSpot[];
  villagerScheduleSpots?: VillagerMapSpotEntry[];
  busBundleCompleted?: boolean;
  goesToDesert?: boolean;
  villagerId?: string;
  villagerName?: string;
  fishNameEn?: string;
  fishNameLocalized?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getInitialMapLayer(spots: MapLocationSpot[]): MapLayer {
  const first = spots[0];
  if (first && first.region === 'ginger_island' && first.gingerCoords) {
    return 'ginger_island';
  }
  return 'valley';
}

export function StardewValleyMap({
  lang,
  mode,
  spots,
  villagerScheduleSpots,
  busBundleCompleted = false,
  goesToDesert = false,
  villagerId,
  villagerName,
  fishNameEn,
}: StardewValleyMapProps) {
  const effectiveEntries: VillagerMapSpotEntry[] = useMemo(() => {
    if (villagerScheduleSpots && villagerScheduleSpots.length > 0) {
      return villagerScheduleSpots;
    }
    return spots.map((spot, idx) => ({
      spot,
      isHome: idx === 0 && mode === 'villager',
      isDesert: false,
      condition: MAP_REGION_LABELS[spot.region],
      schedule: mode === 'villager' ? spot.villagerHint : spot.fishHint,
    }));
  }, [villagerScheduleSpots, spots, mode]);

  const effectiveSpots = useMemo(() => effectiveEntries.map((e) => e.spot), [effectiveEntries]);

  const [selectedSpotId, setSelectedSpotId] = useState<string>(
    effectiveSpots[0]?.id ?? 'pierres_store',
  );
  const [mapLayer, setMapLayer] = useState<MapLayer>(() => getInitialMapLayer(effectiveSpots));
  const [zoomed, setZoomed] = useState<boolean>(false);
  const [showAllLandmarks, setShowAllLandmarks] = useState<boolean>(false);

  useEffect(() => {
    setSelectedSpotId(effectiveSpots[0]?.id ?? 'pierres_store');
    setMapLayer(getInitialMapLayer(effectiveSpots));
    setZoomed(false);
  }, [villagerId, fishNameEn]);

  useEffect(() => {
    if (!effectiveSpots.some((s) => s.id === selectedSpotId)) {
      const fallback = effectiveSpots[0];
      if (fallback) {
        setSelectedSpotId(fallback.id);
        setMapLayer(getInitialMapLayer([fallback]));
      }
    }
  }, [effectiveSpots, selectedSpotId]);

  const highlightedIds = new Set(effectiveSpots.map((s) => s.id));
  const activeEntry =
    effectiveEntries.find((e) => e.spot.id === selectedSpotId) ?? effectiveEntries[0];
  const activeSpot =
    activeEntry?.spot ??
    MAP_SPOTS[selectedSpotId] ??
    effectiveSpots[0] ??
    MAP_SPOTS.pierres_store;

  const hasGingerSpot =
    effectiveSpots.some((s) => s.region === 'ginger_island' && s.gingerCoords) ||
    showAllLandmarks;

  const visibleSpots = (showAllLandmarks ? Object.values(MAP_SPOTS) : effectiveSpots).filter(
    (spot) => {
      if (mapLayer === 'ginger_island') {
        return spot.region === 'ginger_island' && Boolean(spot.gingerCoords);
      }
      return true;
    },
  );

  const getSpotCoords = (spot: MapLocationSpot): { x: number; y: number } => {
    if (mapLayer === 'ginger_island' && spot.gingerCoords) {
      return spot.gingerCoords;
    }
    return { x: spot.x, y: spot.y };
  };

  const activeCoords = getSpotCoords(activeSpot);
  const scale = zoomed ? 1.85 : 1;
  const minTranslate = 100 * (1 - scale);
  const tx = zoomed ? clamp(50 - activeCoords.x * scale, minTranslate, 0) : 0;
  const ty = zoomed ? clamp(50 - activeCoords.y * scale, minTranslate, 0) : 0;

  const handleSelectSpot = (spot: MapLocationSpot) => {
    setSelectedSpotId(spot.id);
    if (spot.region === 'ginger_island' && spot.gingerCoords) {
      setMapLayer('ginger_island');
    } else if (mapLayer === 'ginger_island') {
      setMapLayer('valley');
    }
  };

  const handleSwitchLayer = (layer: MapLayer) => {
    setMapLayer(layer);
    if (layer === 'ginger_island') {
      const firstIsland =
        effectiveSpots.find((s) => s.region === 'ginger_island' && s.gingerCoords) ??
        Object.values(MAP_SPOTS).find((s) => s.region === 'ginger_island' && s.gingerCoords);
      if (firstIsland && activeSpot.region !== 'ginger_island') {
        setSelectedSpotId(firstIsland.id);
      }
    } else if (activeSpot.region === 'ginger_island') {
      const firstValley = effectiveSpots.find((s) => s.region !== 'ginger_island');
      if (firstValley) {
        setSelectedSpotId(firstValley.id);
      }
    }
  };

  const mapSrc =
    mapLayer === 'ginger_island'
      ? '/sprites/world_map_ginger_island.png'
      : '/sprites/world_map_with_island.png';

  const mapAlt =
    mapLayer === 'ginger_island'
      ? lang === 'pt'
        ? 'Mapa oficial da Ilha Gengibre de Stardew Valley 1.6'
        : 'Official Stardew Valley 1.6 Ginger Island World Map'
      : lang === 'pt'
        ? 'Mapa oficial de Stardew Valley 1.6'
        : 'Official Stardew Valley 1.6 World Map';

  return (
    <div className="space-y-3">
      {/* Map Controls + Quick Spot Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {effectiveEntries.map((entry, idx) => {
            const spot = entry.spot;
            const isActive = activeSpot.id === spot.id;
            const isDesertBtn = Boolean(entry.isDesert);

            const buttonClass = isDesertBtn
              ? isActive
                ? 'bg-[#3d8b24] text-white border-[#1b4a0e] ring-2 ring-[#ffe382] shadow-[inset_1px_1px_0_#7dd65b]'
                : 'bg-[#4f9932] text-white border-[#264d16] hover:bg-[#3d8524] shadow-[inset_1px_1px_0_#7dd65b]'
              : isActive
                ? 'bg-[#b35c1e] text-[#fff7e2] border-[#3c1907] shadow-[inset_1px_1px_0_#df8744]'
                : 'bg-[#ffecc6] text-[#3a1a08] border-[#8a4b1c] hover:bg-[#f4be6a]';

            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelectSpot(spot)}
                data-testid={isDesertBtn ? 'desert-spot-button' : undefined}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-display font-bold rounded-[3px] border transition-colors cursor-pointer ${buttonClass}`}
              >
                {isDesertBtn ? (
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{spot.name[lang]}</span>
                {(entry.isHome || (idx === 0 && mode === 'villager' && !villagerScheduleSpots)) &&
                  effectiveEntries.length > 1 && (
                    <span className="opacity-85 text-[10px]">
                      ({lang === 'pt' ? 'Casa' : 'Home'})
                    </span>
                  )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {hasGingerSpot && (
            <div
              role="group"
              aria-label={lang === 'pt' ? 'Camada do Mapa' : 'Map Region'}
              className="stardew-tray p-0.5 flex items-center gap-0.5"
            >
              <button
                type="button"
                onClick={() => handleSwitchLayer('valley')}
                className={`px-2 py-0.5 text-[11px] font-display font-bold rounded-[2px] cursor-pointer transition-colors ${
                  mapLayer === 'valley'
                    ? 'bg-[#4f9932] text-white border border-[#264d16]'
                    : 'text-[#3a1a08] hover:bg-[#eab26d]'
                }`}
              >
                {lang === 'pt' ? 'Vale' : 'Valley'}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLayer('ginger_island')}
                className={`px-2 py-0.5 text-[11px] font-display font-bold rounded-[2px] cursor-pointer transition-colors ${
                  mapLayer === 'ginger_island'
                    ? 'bg-[#4f9932] text-white border border-[#264d16]'
                    : 'text-[#3a1a08] hover:bg-[#eab26d]'
                }`}
              >
                {lang === 'pt' ? 'Ilha Gengibre' : 'Ginger Island'}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAllLandmarks((prev) => !prev)}
            aria-pressed={showAllLandmarks}
            className={`px-2.5 py-1 text-xs font-display font-bold rounded-[3px] border cursor-pointer transition-colors ${
              showAllLandmarks
                ? 'bg-[#783a14] text-[#ffecc6] border-[#3c1907]'
                : 'bg-[#f4be6a] text-[#3a1a08] border-[#783a14] hover:bg-[#fad086]'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Todos os Locais' : 'All Landmarks'}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-pressed={zoomed}
            className="stardew-btn px-2.5 py-1 text-xs font-display font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>
              {zoomed
                ? lang === 'pt'
                  ? 'Ver Mapa'
                  : 'Overview'
                : lang === 'pt'
                  ? 'Focar Ponto'
                  : 'Focus Spot'}
            </span>
          </button>
        </div>
      </div>

      {/* Official Stardew Valley World Map Canvas */}
      <div
        className="relative w-full aspect-[616/376] overflow-hidden rounded-[4px] bg-[#2a5c96] shadow-md"
        data-testid="stardew-interactive-map"
        data-active-spot={activeSpot.id}
        data-map-layer={mapLayer}
        data-zoomed={zoomed ? 'true' : 'false'}
      >
        <div
          className="relative w-full h-full transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
            transformOrigin: '0 0',
          }}
        >
          <img
            src={mapSrc}
            alt={mapAlt}
            draggable={false}
            className="w-full h-full object-fill block select-none"
            style={{ imageRendering: 'pixelated' }}
          />

          {/* Interactive Location Pin Buttons Overlay */}
          {visibleSpots.map((spot) => {
            const isTarget = highlightedIds.has(spot.id);
            const isSelected = activeSpot.id === spot.id;
            const coords = getSpotCoords(spot);

            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelectSpot(spot)}
                title={spot.name[lang]}
                aria-label={spot.name[lang]}
                style={{
                  left: `${coords.x}%`,
                  top: `${coords.y}%`,
                  transform: `translate(-50%, -50%) scale(${1 / scale})`,
                }}
                className={`absolute flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'z-30'
                    : isTarget
                      ? 'z-20 hover:scale-110'
                      : 'z-10 opacity-85 hover:opacity-100 hover:scale-110'
                }`}
              >
                {isTarget ? (
                  <span
                    className={`relative flex items-center justify-center rounded-[4px] border-2 p-0.5 shadow-lg ${
                      isSelected
                        ? 'bg-[#ffecc6] border-[#3c1907] ring-3 ring-[#ffd34e]'
                        : 'bg-[#f4be6a] border-[#59260c]'
                    }`}
                  >
                    {mode === 'villager' && villagerId ? (
                      (() => {
                        const key =
                          villagerId === 'wizard'
                            ? 'Wizard'
                            : villagerId.charAt(0).toUpperCase() + villagerId.slice(1);
                        const src = getSpritePath(key);
                        return src ? (
                          <img
                            src={src}
                            alt={villagerName ?? ''}
                            className="w-6 h-6 object-contain select-none"
                            style={{ imageRendering: 'pixelated' }}
                          />
                        ) : (
                          <MapPin className="w-5 h-5 text-[#993d05]" />
                        );
                      })()
                    ) : fishNameEn ? (
                      <ItemSpriteIcon name={fishNameEn} className="w-6 h-6" />
                    ) : (
                      <MapPin className="w-5 h-5 text-[#993d05]" />
                    )}
                  </span>
                ) : (
                  <span
                    className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shadow ${
                      isSelected
                        ? 'bg-[#ffd34e] border-[#3c1907] scale-125'
                        : 'bg-[#ffecc6]/95 border-[#59260c]'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#783a14]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Location Details Inspector */}
      <div className="stardew-parchment px-4 py-3 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <MapPin className="w-4 h-4 text-[#993d05] shrink-0" />
            <span className="font-display font-bold text-sm sm:text-base text-[#3a1a08]">
              {activeSpot.name[lang]}
            </span>
            {mode === 'villager' && activeEntry && (
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-[2px] border ${
                  activeEntry.isDesert
                    ? 'bg-[#4f9932] text-white border-[#264d16]'
                    : 'bg-[#f4be6a] text-[#3a1a08] border-[#8a4b1c]'
                }`}
              >
                {activeEntry.condition[lang]}
              </span>
            )}
          </div>
          <span className="text-xs font-bold text-[#235c1a]">
            {MAP_REGION_LABELS[activeSpot.region][lang]}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#4a210a] leading-relaxed">
          {mode === 'villager' && activeEntry
            ? activeEntry.schedule[lang]
            : mode === 'villager'
              ? activeSpot.villagerHint[lang]
              : activeSpot.fishHint[lang]}
        </p>
      </div>

      {/* Day & Condition Breakdown Grid for Villagers */}
      {mode === 'villager' && villagerScheduleSpots && villagerScheduleSpots.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-bold text-[#783a14] uppercase tracking-wide">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>
                {lang === 'pt' ? 'Rotina por Dia e Condição' : 'Schedule by Day & Condition'}
              </span>
            </h4>
            {goesToDesert && !busBundleCompleted && (
              <span className="text-[11px] font-medium text-[#8a4b1c]">
                {lang === 'pt'
                  ? 'Conclua o Cofre (Ônibus) para liberar o Deserto'
                  : 'Complete Vault (Bus) bundle to unlock Desert'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {villagerScheduleSpots.map((entry) => {
              const isSelected = activeSpot.id === entry.spot.id;
              return (
                <button
                  key={`${entry.spot.id}-${entry.condition.en}`}
                  type="button"
                  onClick={() => handleSelectSpot(entry.spot)}
                  className={`text-left px-3 py-2 rounded-[3px] border-2 transition-colors cursor-pointer space-y-0.5 ${
                    entry.isDesert
                      ? isSelected
                        ? 'bg-[#d9f0c7] border-[#264d16]'
                        : 'bg-[#e8f6dc] border-[#4f9932] hover:bg-[#d9f0c7]'
                      : isSelected
                        ? 'bg-[#f4be6a] border-[#59260c]'
                        : 'bg-[#ffecc6] border-[#b47134] hover:bg-[#f7d89d]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-xs font-bold leading-tight ${
                        entry.isDesert ? 'text-[#1e5212]' : 'text-[#3a1a08]'
                      }`}
                    >
                      {entry.spot.name[lang]}
                    </span>
                    <span
                      className={`text-[10px] font-bold shrink-0 ${
                        entry.isDesert ? 'text-[#266b16]' : 'text-[#8a4b1c]'
                      }`}
                    >
                      {entry.condition[lang]}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4a210a] leading-snug line-clamp-2">
                    {entry.schedule[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
