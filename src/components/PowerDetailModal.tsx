import { useEffect } from 'react';
import { Check, MapPin, X } from 'lucide-react';
import type { Lang, SpecialPower } from '../types/stardew';
import { UI_TEXT, t } from '../data/i18n';
import { SpecialPowerIcon } from './SpecialPowerIcon';
import { playStardewSound } from '../utils/stardewSound';

interface PowerDetailModalProps {
  power: SpecialPower | null;
  lang: Lang;
  isCollected: boolean;
  onToggleCollected: (powerId: string) => void;
  onClose: () => void;
}

export function PowerDetailModal({
  power,
  lang,
  isCollected,
  onToggleCollected,
  onClose,
}: PowerDetailModalProps) {
  useEffect(() => {
    if (!power) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playStardewSound('close');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [power, onClose]);

  if (!power) return null;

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
      aria-labelledby="power-detail-title"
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
                <SpecialPowerIcon iconKey={power.iconKey} className="w-12 h-12" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <h2
                  id="power-detail-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#3a1a08] leading-tight"
                >
                  {power.name[lang]}
                </h2>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5c2c0f]">
                  <span className="font-semibold">
                    {t(UI_TEXT.powers.categories[power.category], lang)}
                  </span>
                  {power.isNew16 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#235c1a]">1.6</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-bold ${isCollected ? 'text-[#235c1a]' : 'text-[#8a4d04]'}`}
                  >
                    {isCollected
                      ? t(UI_TEXT.powers.collectedBadge, lang)
                      : t(UI_TEXT.powers.notCollectedBadge, lang)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-sound="close"
              aria-label={t(UI_TEXT.powers.closeProfileLabel, lang)}
              className="stardew-btn p-1.5 text-[#3a1a08] shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Toggle Collected Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-[4px] border-2 border-[#b47134] bg-[#ffecc6]">
            <div className="text-sm font-semibold text-[#3a1a08]">
              {isCollected
                ? lang === 'pt'
                  ? 'Marcado como já obtido na sua coleção.'
                  : 'Marked as collected in your tracker.'
                : lang === 'pt'
                  ? 'Ainda não marcado na sua coleção.'
                  : 'Not yet marked as collected.'}
            </div>
            <button
              type="button"
              data-sound="bundle"
              aria-pressed={isCollected}
              onClick={() => onToggleCollected(power.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-display font-bold rounded-[4px] border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCollected
                  ? 'bg-[#3d7a32] text-white border-[#22471b] hover:bg-[#326628]'
                  : 'stardew-btn text-[#3a1a08]'
              }`}
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>
                {isCollected
                  ? t(UI_TEXT.powers.collectedBadge, lang)
                  : t(UI_TEXT.powers.markCollected, lang)}
              </span>
            </button>
          </div>

          {/* Permanent Effect */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-[#235c1a] uppercase tracking-wide">
              {t(UI_TEXT.powers.effectLabel, lang)}
            </h3>
            <p className="stardew-parchment p-3.5 text-sm sm:text-base font-medium text-[#3a1a08] leading-relaxed">
              {power.effect[lang]}
            </p>
          </section>

          {/* Where & Cost Quick Summary */}
          {(power.locationHint || power.cost) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {power.locationHint && (
                <div className="stardew-parchment px-3.5 py-2.5 space-y-1">
                  <div className="text-[11px] font-bold text-[#6e3410] uppercase flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t(UI_TEXT.powers.locationLabel, lang)}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#3a1a08]">
                    {power.locationHint[lang]}
                  </div>
                </div>
              )}
              {power.cost && (
                <div className="stardew-parchment px-3.5 py-2.5 space-y-1">
                  <div className="text-[11px] font-bold text-[#6e3410] uppercase">
                    {t(UI_TEXT.powers.costLabel, lang)}
                  </div>
                  <div className="text-sm font-semibold text-[#3a1a08] tabular-nums">
                    {power.cost[lang]}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* How to Obtain Steps */}
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#993d05] uppercase tracking-wide">
              {t(UI_TEXT.powers.howToGetLabel, lang)}
            </h3>
            <ol className="stardew-parchment divide-y divide-[#e5d4b5]">
              {power.howToGet.map((step, index) => (
                <li key={step.en} className="px-4 py-3 flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-[#993d05] bg-[#f4d293] border border-[#b47134] rounded-[3px] px-2 py-0.5 shrink-0 tabular-nums mt-0.5">
                    {index + 1}
                  </span>
                  <p className="text-sm text-[#3a1a08] leading-relaxed">{step[lang]}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
