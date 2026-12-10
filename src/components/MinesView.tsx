import { useState } from 'react';
import type { Lang } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { MINE_ZONES } from '../data/mines';
import { ItemSpriteIcon } from './ItemSpriteIcon';

interface MinesViewProps {
  lang: Lang;
}

const ELEVATOR_CHECKPOINTS = [
  5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120,
];

function getZoneIdForFloor(floor: number): string {
  if (floor <= 39) return 'earth_mines';
  if (floor <= 79) return 'frozen_mines';
  return 'lava_mines';
}

export function MinesView({ lang }: MinesViewProps) {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('earth_mines');
  const [selectedFloor, setSelectedFloor] = useState<number>(20);
  const [imgError, setImgError] = useState(false);

  const activeZone = MINE_ZONES.find((z) => z.id === selectedZoneId) ?? MINE_ZONES[0];
  const isRegularMineZone =
    selectedZoneId === 'earth_mines' ||
    selectedZoneId === 'frozen_mines' ||
    selectedZoneId === 'lava_mines';

  const handleFloorClick = (floor: number) => {
    setSelectedFloor(floor);
    setSelectedZoneId(getZoneIdForFloor(floor));
  };

  const oresAtSelectedFloor = isRegularMineZone
    ? activeZone.oresAndGems.filter(
        (o) =>
          o.minFloor !== undefined &&
          o.maxFloor !== undefined &&
          selectedFloor >= o.minFloor &&
          selectedFloor <= o.maxFloor,
      )
    : [];

  return (
    <div className="space-y-5">
      <div className="stardew-parchment p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 overflow-hidden stardew-slot shrink-0 flex items-center justify-center">
            {!imgError ? (
              <img
                src="src/assets/images/mine_cavern_crest_1796833308544.jpg"
                alt={t(UI_TEXT.mines.title, lang)}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-mono font-bold text-sm text-[#e3c7ff]">120F</span>
            )}
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.mines.title, lang)}</h2>
            <p className="text-sm text-[#5c2c0f] mt-0.5">{t(UI_TEXT.mines.subtitle, lang)}</p>
          </div>
        </div>
      </div>

      <section className="stardew-parchment p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <h3 className="text-lg font-bold text-[#3a1a08]">{t(UI_TEXT.mines.elevatorTitle, lang)}</h3>
          <span className="text-xs font-medium text-[#6e3410]">{t(UI_TEXT.mines.elevatorHint, lang)}</span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 bg-[#9b5523] p-1.5 rounded-[3px]">
          {ELEVATOR_CHECKPOINTS.map((floor) => {
            const isSelected = selectedFloor === floor && isRegularMineZone;
            const zoneTone =
              floor <= 39
                ? 'hover:bg-[#fae0a8]'
                : floor <= 79
                  ? 'hover:bg-[#d6e7f2]'
                  : 'hover:bg-[#f5cbc2]';
            return (
              <button
                key={floor}
                type="button"
                onClick={() => handleFloorClick(floor)}
                className={`py-2 text-xs font-mono font-bold rounded-[3px] transition-colors tabular-nums cursor-pointer ${
                  isSelected
                    ? 'stardew-btn-green'
                    : `bg-[#f7d89d] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff1cf] ${zoneTone}`
                }`}
              >
                {floor}
              </button>
            );
          })}
        </div>

        {isRegularMineZone && oresAtSelectedFloor.length > 0 && (
          <div className="pt-2.5 border-t-2 border-[#c88d4c] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-bold text-[#235c1a] whitespace-nowrap">
              {t(UI_TEXT.mines.selectedFloorLabel, lang)} {selectedFloor}:
            </span>
            {oresAtSelectedFloor.map((o) => (
              <span key={o.name.en} className="inline-flex items-center gap-1.5 font-semibold text-[#3a1a08]">
                <span className="stardew-slot p-0.5 inline-flex items-center justify-center shrink-0">
                  <ItemSpriteIcon name={o.spriteName ?? o.name.en} className="w-4 h-4" />
                </span>
                <span>{o.name[lang]}</span>
              </span>
            ))}
          </div>
        )}
      </section>

      <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
        {MINE_ZONES.map((zone) => {
          const active = zone.id === activeZone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedZoneId(zone.id)}
              className={`px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                  : 'text-[#3a1a08] hover:bg-[#e8ae66]'
              }`}
            >
              {zone.name[lang]}
            </button>
          );
        })}
      </div>

      <div className="stardew-parchment p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 border-b-2 border-[#b47134] pb-3">
          <h3 className="text-xl sm:text-2xl font-bold text-[#3a1a08]">{activeZone.name[lang]}</h3>
          <span className="font-mono text-sm font-bold text-[#6e3410] tabular-nums">
            {lang === 'pt' ? `Andares ${activeZone.floors}` : `Floors ${activeZone.floors}`}
          </span>
        </div>

        <p className="text-sm text-[#4a210a] leading-relaxed">{activeZone.summary[lang]}</p>

        {/* Ores, Minerals & Exact Floor Levels */}
        <div>
          <div className="text-xs font-bold text-[#6e3410] uppercase tracking-wide mb-2.5">
            {t(UI_TEXT.mines.oresLabel, lang)}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activeZone.oresAndGems.map((o) => {
              const activeOnSelectedFloor =
                isRegularMineZone &&
                o.minFloor !== undefined &&
                o.maxFloor !== undefined &&
                selectedFloor >= o.minFloor &&
                selectedFloor <= o.maxFloor;
              return (
                <div
                  key={o.name.en}
                  className={`flex items-center gap-3 p-2.5 rounded-[4px] border-2 ${
                    activeOnSelectedFloor
                      ? 'bg-[#e3f0c4] border-[#4f8439]'
                      : 'bg-[#fff3d6] border-[#c88d4c]'
                  }`}
                >
                  <span className="stardew-slot p-1 shrink-0 flex items-center justify-center">
                    <ItemSpriteIcon name={o.spriteName ?? o.name.en} className="w-6 h-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#3a1a08] leading-tight">
                      {o.name[lang]}
                    </div>
                    <div className="text-xs font-semibold text-[#6e3410] mt-0.5 tabular-nums">
                      {o.floors[lang]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monsters & Drops with Creature & Loot Icons */}
        <div>
          <h4 className="text-base font-bold text-[#3a1a08] mb-3">
            {t(UI_TEXT.mines.monstersLabel, lang)}
          </h4>
          <div className="overflow-x-auto border-2 border-[#9b5523] rounded-[4px]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f2c67e] text-[#3a1a08] text-xs font-bold border-b-2 border-[#9b5523]">
                  <th className="py-2.5 px-3">{lang === 'pt' ? 'Monstro' : 'Monster'}</th>
                  <th className="py-2.5 px-3 text-right">{t(UI_TEXT.mines.hpLabel, lang)}</th>
                  <th className="py-2.5 px-3 text-right">{t(UI_TEXT.mines.dmgLabel, lang)}</th>
                  <th className="py-2.5 px-3 text-right">{t(UI_TEXT.mines.xpLabel, lang)}</th>
                  <th className="py-2.5 px-3">{t(UI_TEXT.mines.dropsLabel, lang)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9ae6f] bg-[#ffecc6]">
                {activeZone.monsters.map((monster) => (
                  <tr key={monster.id} className="hover:bg-[#f7d89d]">
                    <td className="py-2.5 px-3 align-top">
                      <div className="flex items-start gap-3">
                        <span className="stardew-slot p-1 shrink-0 flex items-center justify-center">
                          <ItemSpriteIcon name={monster.name.en} className="w-7 h-7" />
                        </span>
                        <div>
                          <div className="font-bold text-[#3a1a08]">{monster.name[lang]}</div>
                          {monster.floors && (
                            <div className="text-xs font-mono font-medium text-[#6e3410] tabular-nums mt-0.5">
                              {monster.floors[lang]}
                            </div>
                          )}
                          {monster.note && (
                            <div className="text-xs font-normal text-[#8a4718] mt-0.5">
                              {monster.note[lang]}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#8e2424] align-top">
                      {monster.hp}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-medium tabular-nums text-[#5c2c0f] align-top">
                      {monster.damage}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#235c1a] align-top">
                      {monster.xp}
                    </td>
                    <td className="py-2.5 px-3 text-[#3a1a08] align-top">
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                        {monster.drops.map((d) => (
                          <span key={d.en} className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium">
                            <span className="stardew-slot p-0.5 inline-flex items-center justify-center shrink-0">
                              <ItemSpriteIcon name={d.en} className="w-4 h-4" />
                            </span>
                            <span>{d[lang]}</span>
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
