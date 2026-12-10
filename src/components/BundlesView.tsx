import { useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw } from 'lucide-react';
import type { Lang } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { BUNDLE_ROOMS } from '../data/bundles';
import { ItemSpriteIcon } from './ItemSpriteIcon';
import { StarQualityIcon } from './StardewIcons';

interface BundlesViewProps {
  lang: Lang;
  checkedItems: Record<string, boolean>;
  onToggleItem: (itemId: string) => void;
  onResetAll: () => void;
}

export function BundlesView({ lang, checkedItems, onToggleItem, onResetAll }: BundlesViewProps) {
  const [activeRoomId, setActiveRoomId] = useState<string>(BUNDLE_ROOMS[0].id);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [crestImgError, setCrestImgError] = useState(false);

  const allBundles = BUNDLE_ROOMS.flatMap((r) => r.bundles);
  const completedBundlesCount = allBundles.filter((b) => {
    const count = b.items.filter((item) => checkedItems[item.id]).length;
    return count >= b.requiredCount;
  }).length;

  const totalRequiredSlots = allBundles.reduce((sum, b) => sum + b.requiredCount, 0);
  const completedSlots = allBundles.reduce((sum, b) => {
    const count = b.items.filter((item) => checkedItems[item.id]).length;
    return sum + Math.min(count, b.requiredCount);
  }, 0);

  const completionPct = Math.round((completedBundlesCount / allBundles.length) * 100);
  const activeRoom = BUNDLE_ROOMS.find((r) => r.id === activeRoomId) ?? BUNDLE_ROOMS[0];

  const visibleBundles = activeRoom.bundles.filter((bundle) => {
    if (!hideCompleted) return true;
    const count = bundle.items.filter((item) => checkedItems[item.id]).length;
    return count < bundle.requiredCount;
  });

  return (
    <div className="space-y-5">
      <div className="stardew-parchment p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 overflow-hidden stardew-slot shrink-0 flex items-center justify-center">
            {!crestImgError ? (
              <img
                src="src/assets/images/junimo_bundle_crest_1796833309319.jpg"
                alt={t(UI_TEXT.bundles.title, lang)}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setCrestImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display font-bold text-lg text-[#3d7a32]">CC</span>
            )}
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#3a1a08]">{t(UI_TEXT.bundles.title, lang)}</h2>
            <p className="text-sm text-[#5c2c0f] mt-0.5">{t(UI_TEXT.bundles.subtitle, lang)}</p>
          </div>
        </div>

        <div className="w-full md:w-72 space-y-2 shrink-0">
          <div className="flex items-baseline justify-between text-xs font-bold text-[#3a1a08] tabular-nums">
            <span>{t(UI_TEXT.bundles.totalProgress, lang)}</span>
            <span className="font-mono">
              {completedBundlesCount}/{allBundles.length} ({completionPct}%)
            </span>
          </div>
          <div className="w-full h-3.5 bg-[#cfa061] rounded-[2px] overflow-hidden border-2 border-[#6b3010]">
            <div
              className="h-full bg-[#4f9932] transition-all duration-200"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="text-xs text-[#6e3410] font-medium tabular-nums">
            {completedSlots}/{totalRequiredSlots} {t(UI_TEXT.bundles.itemsChecked, lang)}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="stardew-tray flex flex-wrap items-center gap-1 p-1">
          {BUNDLE_ROOMS.map((room) => {
            const roomDone = room.bundles.filter(
              (b) => b.items.filter((i) => checkedItems[i.id]).length >= b.requiredCount,
            ).length;
            const active = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveRoomId(room.id)}
                className={`px-3 py-1.5 font-display text-sm font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#ffecc6] text-[#3a1a08] border border-[#783a14] shadow-[inset_1px_1px_0_#fff9e8]'
                    : 'text-[#3a1a08] hover:bg-[#e8ae66]'
                }`}
              >
                {room.name[lang]} ({roomDone}/{room.bundles.length})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHideCompleted((prev) => !prev)}
            className="stardew-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hideCompleted ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{t(UI_TEXT.bundles.hideCompleted, lang)}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="stardew-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#8a1e1e] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.bundles.resetAll, lang)}</span>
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
                {t(UI_TEXT.bundles.confirmReset, lang)}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="stardew-btn px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t(UI_TEXT.bundles.cancel, lang)}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h3 className="text-xl sm:text-2xl font-bold text-[#3a1a08]">{activeRoom.name[lang]}</h3>
        <div className="text-sm text-[#235c1a] font-bold">
          {t(UI_TEXT.bundles.roomReward, lang)}: {activeRoom.reward[lang]}
        </div>
      </div>

      {visibleBundles.length === 0 ? (
        <div className="stardew-parchment p-8 text-center text-sm text-[#235c1a] font-bold">
          {lang === 'pt'
            ? 'Todos os conjuntos desta sala já foram concluídos!'
            : 'All bundles in this room are already completed!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visibleBundles.map((bundle) => {
            const donatedCount = bundle.items.filter((i) => checkedItems[i.id]).length;
            const isComplete = donatedCount >= bundle.requiredCount;

            return (
              <section
                key={bundle.id}
                className={`stardew-parchment p-4 sm:p-5 flex flex-col justify-between transition-colors ${
                  isComplete ? 'bg-[#e3f0c4] border-[#4f8439]' : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#e5d4b5]">
                    <div>
                      <h4 className="text-base font-bold text-[#2d1b0e]">{bundle.name[lang]}</h4>
                      <div className="text-xs text-[#6b4829] mt-0.5">
                        {t(UI_TEXT.bundles.bundleReward, lang)}: {bundle.reward[lang]}
                      </div>
                    </div>
                    <div
                      className={`text-xs font-mono font-semibold whitespace-nowrap tabular-nums ${
                        isComplete ? 'text-[#2f6b27]' : 'text-[#5c3d24]'
                      }`}
                    >
                      {Math.min(donatedCount, bundle.requiredCount)}/{bundle.requiredCount}{' '}
                      {isComplete ? `· ${t(UI_TEXT.bundles.completeLabel, lang)}` : ''}
                    </div>
                  </div>

                  <ul className="divide-y divide-[#efe2ca] mt-2">
                    {bundle.items.map((item) => {
                      const checked = Boolean(checkedItems[item.id]);
                      return (
                        <li key={item.id}>
                          <label className="flex items-center justify-between gap-3 py-2 cursor-pointer group">
                            <div className="flex items-center gap-3 min-w-0">
                              <input
                                type="checkbox"
                                checked={checked}
                                data-sound="bundle"
                                onChange={() => onToggleItem(item.id)}
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`w-5 h-5 rounded flex items-center justify-center border-2 shrink-0 transition-colors ${
                                  checked
                                    ? 'bg-[#3d7a32] border-[#264f1f] text-white'
                                    : 'bg-[#fffdf8] border-[#a87843] group-hover:border-[#6e431a]'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                              </span>
                              <span className="stardew-slot p-1 rounded shrink-0 flex items-center justify-center">
                                <ItemSpriteIcon name={item.name.en} className="w-5 h-5" />
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-sm font-medium text-[#2d180a]">
                                  <span className={checked ? 'line-through text-[#6b4829]' : ''}>
                                    {item.quantity ? `${item.quantity}× ` : ''}
                                    {item.name[lang]}
                                  </span>
                                  {item.quality && item.quality !== 'normal' && (
                                    <StarQualityIcon quality={item.quality} />
                                  )}
                                </div>
                                <div className="text-xs text-[#7c532c] truncate">
                                  {item.source[lang]}
                                </div>
                              </div>
                            </div>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
