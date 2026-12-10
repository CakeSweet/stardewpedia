import { useState } from 'react';
import type { Lang, Season, Villager } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { FESTIVALS } from '../data/calendar';
import { VILLAGERS } from '../data/villagers';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { NpcPortrait } from './NpcPortrait';
import { SeasonIcon } from './StardewIcons';

interface CalendarViewProps {
  lang: Lang;
  onOpenProfile: (villager: Villager) => void;
}

const SEASONS: Season[] = ['spring', 'summer', 'fall', 'winter'];

export function CalendarView({ lang, onOpenProfile }: CalendarViewProps) {
  const [season, setSeason] = useState<Season>('spring');
  const [selectedDay, setSelectedDay] = useState<number>(13);

  const weekdays = UI_TEXT.weekdays[lang];
  const seasonVillagers = VILLAGERS.filter((v) => v.birthday.season === season);
  const seasonFestivals = FESTIVALS.filter((f) => f.season === season);

  const getBirthdaysOnDay = (day: number): Villager[] =>
    seasonVillagers.filter((v) => v.birthday.day === day);

  const getFestivalsOnDay = (day: number) =>
    seasonFestivals.filter((f) => day >= f.startDay && day <= f.endDay);

  const activeBirthdays = getBirthdaysOnDay(selectedDay);
  const activeFestivals = getFestivalsOnDay(selectedDay);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b-2 border-[#b47134] pb-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.calendar.title, lang)}</h2>
          <p className="text-sm text-[#5c2c0f] mt-1">{t(UI_TEXT.calendar.subtitle, lang)}</p>
        </div>

        <div className="stardew-tray flex flex-wrap items-center gap-1 p-1 self-start max-w-full">
          {SEASONS.map((s) => {
            const active = season === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSeason(s);
                  const firstEvent =
                    FESTIVALS.find((f) => f.season === s)?.startDay ??
                    VILLAGERS.find((v) => v.birthday.season === s)?.birthday.day ??
                    1;
                  setSelectedDay(firstEvent);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                    : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                }`}
              >
                <SeasonIcon season={s} className="w-4 h-4" />
                <span>{t(UI_TEXT.seasons[s], lang)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {season === 'summer' && (
        <div className="rounded-[4px] px-4 py-3 text-sm font-medium text-[#214b19] bg-[#d8eab9] border-2 border-[#4f8439]">
          {t(UI_TEXT.calendar.greenRainNote, lang)}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 stardew-parchment p-3.5 sm:p-4">
          <div className="grid grid-cols-7 gap-1.5 mb-2">
            {weekdays.map((wd) => (
              <div
                key={wd}
                className="text-center font-display text-sm font-bold text-[#6e3410] py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 bg-[#9b5523] p-1.5 rounded-[3px]">
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
              const birthdays = getBirthdaysOnDay(day);
              const fests = getFestivalsOnDay(day);
              const isSelected = selectedDay === day;
              const hasEvent = birthdays.length > 0 || fests.length > 0;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  aria-label={`${t(UI_TEXT.seasons[season], lang)} ${day}`}
                  className={`min-h-[78px] sm:min-h-[88px] p-1.5 rounded-[2px] text-left flex flex-col justify-between transition-colors border cursor-pointer ${
                    isSelected
                      ? 'bg-[#f4be6a] border-[#3c1907] ring-2 ring-[#ffe9a6]'
                      : hasEvent
                        ? 'bg-[#fff3d6] border-[#c88d4c] hover:bg-[#fae0a8]'
                        : 'bg-[#f7d89d] border-[#cfa061] hover:bg-[#f2ca82]'
                  }`}
                >
                  <span className="font-display text-sm font-bold text-[#4a210a] tabular-nums leading-none">
                    {day}
                  </span>

                  <div className="space-y-0.5 w-full overflow-hidden">
                    {fests.map((f) => (
                      <div
                        key={f.id}
                        className="text-[11px] leading-tight font-bold text-[#993d05] line-clamp-2"
                        title={f.name[lang]}
                      >
                        ★ {f.name[lang]}
                      </div>
                    ))}
                    {birthdays.map((b) => (
                      <div
                        key={b.id}
                        className="text-[11px] leading-tight font-semibold text-[#235c1a] truncate"
                        title={b.name[lang]}
                      >
                        ♥ {b.name[lang]}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="xl:col-span-4 stardew-parchment p-5 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#b47134] pb-3">
            <div className="flex items-center gap-2">
              <SeasonIcon season={season} className="w-5 h-5" />
              <h3 className="text-xl font-bold text-[#3a1a08] tabular-nums">
                {t(UI_TEXT.seasons[season], lang)} {selectedDay}
              </h3>
            </div>
            <span className="font-display text-sm font-bold text-[#6e3410]">
              {weekdays[(selectedDay - 1) % 7]}
            </span>
          </div>

          {activeFestivals.length === 0 && activeBirthdays.length === 0 && (
            <p className="text-sm text-[#5c2c0f] py-4">
              {t(UI_TEXT.calendar.quietDay, lang)}
            </p>
          )}

          {activeFestivals.map((fest) => (
            <div key={fest.id} className="space-y-2 pb-4 border-b border-[#c88d4c] last:border-b-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-bold text-base text-[#993d05]">
                  ★ {fest.name[lang]}
                </h4>
                <span className="text-xs font-medium text-[#6e3410] whitespace-nowrap">
                  {fest.isNew16 ? t(UI_TEXT.calendar.new16Label, lang) : t(UI_TEXT.calendar.festivalLabel, lang)}
                </span>
              </div>
              <div className="text-xs text-[#5c2c0f] flex flex-wrap gap-x-2 gap-y-1">
                <span className="font-mono tabular-nums">{fest.time[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{fest.location[lang]}</span>
              </div>
              <p className="text-sm text-[#3a1a08] leading-relaxed">
                {fest.description[lang]}
              </p>
            </div>
          ))}

          {activeBirthdays.map((villager) => (
            <div key={villager.id} className="space-y-3 pb-4 border-b border-[#c88d4c] last:border-b-0 last:pb-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onOpenProfile(villager)}
                    data-sound="open"
                    aria-label={`${t(UI_TEXT.villagers.openProfileLabel, lang)}: ${villager.name[lang]}`}
                    className="shrink-0 rounded-[4px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4f9932]"
                  >
                    <NpcPortrait villagerId={villager.id} name={villager.name[lang]} size="md" />
                  </button>
                  <div className="min-w-0">
                    <h4 className="font-bold text-base text-[#235c1a] leading-tight">
                      <button
                        type="button"
                        onClick={() => onOpenProfile(villager)}
                        data-sound="open"
                        className="hover:underline text-left cursor-pointer"
                      >
                        ♥ {villager.name[lang]}
                      </button>
                    </h4>
                    <span className="text-xs font-medium text-[#5c2c0f]">
                      {t(UI_TEXT.calendar.birthdayLabel, lang)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#5c2c0f]">
                {t(UI_TEXT.calendar.birthdayTip, lang)}
              </p>
              <div>
                <div className="text-xs font-bold text-[#5c2c0f] mb-1.5">
                  {t(UI_TEXT.villagers.lovedGiftsLabel, lang)}
                </div>
                <ul className="text-sm text-[#3a1a08] space-y-1.5">
                  {villager.lovedGifts.map((gift) => (
                    <li key={gift.en} className="flex items-center gap-2">
                      <span className="stardew-slot p-0.5 inline-flex items-center justify-center shrink-0">
                        <ItemSpriteIcon name={gift.en} className="w-4 h-4" />
                      </span>
                      <span className="font-medium">{gift[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenProfile(villager)}
                data-sound="open"
                className="text-xs font-bold text-[#235c1a] hover:underline cursor-pointer"
              >
                {t(UI_TEXT.villagers.openProfileLabel, lang)} →
              </button>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
