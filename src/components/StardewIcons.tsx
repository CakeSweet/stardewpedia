import type { Season } from '../types/stardew';

export function SeasonIcon({ season, className = 'w-4 h-4' }: { season: Season; className?: string }) {
  if (season === 'spring') {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path
          fill="#E87A90"
          d="M6 2h4v3h3v4h-3v3H6V9H3V5h3V2z"
        />
        <rect x="6" y="6" width="4" height="4" fill="#FCE181" />
      </svg>
    );
  }
  if (season === 'summer') {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="4" fill="#E59A1A" />
        <path
          stroke="#E59A1A"
          strokeWidth="1.5"
          d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M13 3l-1.5 1.5M4.5 11.5L3 13"
        />
      </svg>
    );
  }
  if (season === 'fall') {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path
          fill="#C95924"
          d="M8 1l2 4 4-1-2 4 2 3-4-1-2 4-2-4-4 1 2-3-2-4 4 1z"
        />
        <rect x="7.2" y="11" width="1.6" height="4" fill="#6B3F1D" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        stroke="#4A89B8"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M8 1.5v13M2.5 4.8l11 6.4M13.5 4.8l-11 6.4"
      />
      <circle cx="8" cy="8" r="1.8" fill="#BCE0F5" />
    </svg>
  );
}

export function GoldCoinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="#E3A11B" stroke="#9B6408" strokeWidth="1.2" />
      <rect x="7" y="4.5" width="2" height="7" rx="0.5" fill="#FFF3C4" />
    </svg>
  );
}

export function StarQualityIcon({
  quality = 'gold',
  className = 'w-3.5 h-3.5',
}: {
  quality?: 'silver' | 'gold' | 'iridium';
  className?: string;
}) {
  const fill = quality === 'gold' ? '#E5A015' : quality === 'silver' ? '#9CA3AF' : '#8B46C6';
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M8 1.5l2 4.2 4.6.6-3.3 3.2.8 4.6L8 11.9l-4.1 2.2.8-4.6L1.4 6.3 6 5.7z"
      />
    </svg>
  );
}
