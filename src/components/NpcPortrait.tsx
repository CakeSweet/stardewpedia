import { useState } from 'react';
import { getSpritePath } from '../data/sprites';

interface NpcPortraitProps {
  villagerId: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const ID_TO_SPRITE_KEY: Record<string, string> = {
  wizard: 'Wizard',
};

export function NpcPortrait({ villagerId, name, size = 'md' }: NpcPortraitProps) {
  const [imgError, setImgError] = useState(false);
  const lookupKey =
    ID_TO_SPRITE_KEY[villagerId] ??
    villagerId.charAt(0).toUpperCase() + villagerId.slice(1);
  const spriteSrc = getSpritePath(lookupKey);

  const sizeClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20' : 'w-12 h-12';

  return (
    <div
      className={`${sizeClass} stardew-slot rounded-md overflow-hidden shrink-0 flex items-center justify-center bg-[#f4DFBA]`}
      title={name}
    >
      {spriteSrc && !imgError ? (
        <img
          src={spriteSrc}
          alt={name}
          draggable={false}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain select-none"
          style={{ imageRendering: 'pixelated' }}
        />
      ) : (
        <span className="font-display font-bold text-sm text-[#5c3d24]">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}
