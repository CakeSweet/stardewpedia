import { SPECIAL_POWER_SPRITES } from '../data/sprites';

interface SpecialPowerIconProps {
  iconKey: string;
  className?: string;
}

export function SpecialPowerIcon({ iconKey, className = 'w-6 h-6' }: SpecialPowerIconProps) {
  const src = SPECIAL_POWER_SPRITES[iconKey] ?? 'sprites/book_of_stars.png';

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      aria-hidden="true"
      className={`${className} object-contain shrink-0 select-none`}
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
