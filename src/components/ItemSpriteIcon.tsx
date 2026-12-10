import { useState } from 'react';
import { getSpritePath } from '../data/sprites';

interface ItemSpriteIconProps {
  name: string;
  className?: string;
}

export function ItemSpriteIcon({ name, className = 'w-5 h-5' }: ItemSpriteIconProps) {
  const [imgError, setImgError] = useState(false);
  const spriteSrc = getSpritePath(name);

  if (spriteSrc && !imgError) {
    return (
      <img
        src={spriteSrc}
        alt=""
        draggable={false}
        aria-hidden="true"
        onError={() => setImgError(true)}
        className={`${className} object-contain shrink-0 select-none`}
        style={{ imageRendering: 'pixelated' }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="8" height="8" fill="#B5894E" />
      <rect x="5" y="5" width="6" height="6" fill="#E8C688" />
      <rect x="6" y="6" width="2" height="2" fill="#FFF7DF" />
    </svg>
  );
}
