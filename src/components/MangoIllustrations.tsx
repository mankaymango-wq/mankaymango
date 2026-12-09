import React from 'react';
import { type MangoVariety } from '../data/mangoes';

export function MangoWorldLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mw-mango-grad" x1="14" y1="12" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC928" />
          <stop offset="55%" stopColor="#FF9638" />
          <stop offset="100%" stopColor="#E66424" />
        </linearGradient>
        <linearGradient id="mw-leaf-grad" x1="28" y1="6" x2="52" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F8B45" />
          <stop offset="100%" stopColor="#28543A" />
        </linearGradient>
      </defs>
      {/* Mango fruit */}
      <path
        d="M34 15C22 15 14 24 14 35C14 47 22 56 32 56C41 56 49 48 50 37C51 25 45 15 34 15Z"
        fill="url(#mw-mango-grad)"
      />
      {/* Highlight */}
      <path
        d="M23 24C20 28 19 35 21 41"
        stroke="#FFF9E9"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Stem & Leaf */}
      <path d="M33 15C33 10 35 7 38 5" stroke="#28543A" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M34 14C39 7 49 7 53 13C47 19 39 19 34 14Z"
        fill="url(#mw-leaf-grad)"
      />
    </svg>
  );
}

export function VarietyBotanicalArt({
  variety,
  className = 'w-full h-full',
}: {
  variety: MangoVariety;
  className?: string;
}) {
  const configs: Record<
    MangoVariety['illustrationType'],
    { c1: string; c2: string; c3: string; shape: 'oval' | 'long' | 'heart' | 'compact' }
  > = {
    naomi: { c1: '#E94E34', c2: '#FF9638', c3: '#4F8B45', shape: 'oval' },
    keitt: { c1: '#3F7D3B', c2: '#639E4D', c3: '#28543A', shape: 'oval' },
    crimson: { c1: '#D93B32', c2: '#FFC928', c3: '#FF9638', shape: 'oval' },
    kent: { c1: '#2F6B3E', c2: '#558B47', c3: '#D95D39', shape: 'oval' },
    tommy_atkins: { c1: '#D83F2D', c2: '#FF9638', c3: '#4F8B45', shape: 'oval' },
    palmer: { c1: '#8D2D4E', c2: '#C84B59', c3: '#4F8B45', shape: 'long' },
    heidi: { c1: '#FFC928', c2: '#FF9638', c3: '#D94B38', shape: 'heart' },
    owais: { c1: '#F7C027', c2: '#FF9D2E', c3: '#4F8B45', shape: 'compact' },
    sokary: { c1: '#FFD54A', c2: '#F5A623', c3: '#689F38', shape: 'compact' },
    zebda: { c1: '#4F8B45', c2: '#7CB342', c3: '#28543A', shape: 'oval' },
    hindi: { c1: '#E79A26', c2: '#FFC928', c3: '#4F8B45', shape: 'long' },
    fons: { c1: '#D97B29', c2: '#F4B43A', c3: '#4F8B45', shape: 'compact' },
    mabrouka: { c1: '#709F3B', c2: '#E5B82E', c3: '#28543A', shape: 'oval' },
  };

  const cfg = configs[variety.illustrationType];
  const gradId = `var-grad-${variety.id}`;

  return (
    <svg viewBox="0 0 320 240" fill="none" className={className} aria-label={variety.nameEn}>
      <rect width="320" height="240" fill="#FFFDF6" />
      {/* Subtle botanical grid rings */}
      <circle cx="160" cy="120" r="88" stroke="#28543A" strokeOpacity="0.06" strokeDasharray="4 6" />
      <circle cx="160" cy="120" r="62" stroke={cfg.c1} strokeOpacity="0.12" />
      <defs>
        <linearGradient id={gradId} x1="95" y1="45" x2="225" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cfg.c3} />
          <stop offset="45%" stopColor={cfg.c1} />
          <stop offset="100%" stopColor={cfg.c2} />
        </linearGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="160" cy="198" rx="56" ry="10" fill="#28543A" fillOpacity="0.08" />

      {/* Leaf */}
      <path
        d="M164 58C184 36 218 36 232 54C212 72 182 72 164 58Z"
        fill="#4F8B45"
      />
      <path d="M164 58L218 52" stroke="#28543A" strokeWidth="1.8" strokeOpacity="0.5" />

      {/* Fruit silhouette based on shape */}
      {cfg.shape === 'long' && (
        <path
          d="M160 54C128 54 114 82 114 126C114 166 130 192 158 192C184 192 204 168 206 128C208 86 192 54 160 54Z"
          fill={`url(#${gradId})`}
        />
      )}
      {cfg.shape === 'heart' && (
        <path
          d="M160 62C132 58 106 78 106 112C106 146 136 184 162 188C184 184 214 150 214 114C214 82 190 62 160 62Z"
          fill={`url(#${gradId})`}
        />
      )}
      {cfg.shape === 'compact' && (
        <path
          d="M160 64C128 64 110 92 112 126C114 162 134 186 160 186C188 186 208 160 208 126C208 92 192 64 160 64Z"
          fill={`url(#${gradId})`}
        />
      )}
      {cfg.shape === 'oval' && (
        <path
          d="M160 56C124 56 102 86 104 126C106 164 130 190 160 190C192 190 216 162 216 124C216 86 196 56 160 56Z"
          fill={`url(#${gradId})`}
        />
      )}

      {/* Gloss curve */}
      <path
        d="M132 86C122 104 122 132 130 152"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeOpacity="0.38"
      />
      {/* Stem */}
      <path d="M160 58C160 44 165 36 174 32" stroke="#28543A" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function HistoryIllustration({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    egypt_1800s: (
      <>
        <circle cx="48" cy="48" r="36" fill="#FFC928" fillOpacity="0.24" />
        <path d="M18 64C30 58 42 66 54 60C64 55 72 60 78 62" stroke="#28543A" strokeWidth="3" strokeLinecap="round" />
        <path d="M48 24C39 24 34 32 34 40C34 49 41 56 48 56C55 56 62 49 62 40C62 32 57 24 48 24Z" fill="#FF9638" />
        <path d="M49 24C54 18 62 18 65 23C60 28 53 28 49 24Z" fill="#4F8B45" />
      </>
    ),
    ismailia_1940s: (
      <>
        <circle cx="48" cy="48" r="36" fill="#4F8B45" fillOpacity="0.16" />
        <path d="M48 70V40" stroke="#28543A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M48 44C38 34 26 36 24 44C34 50 42 49 48 44Z" fill="#4F8B45" />
        <path d="M48 40C58 28 70 30 72 38C62 45 54 45 48 40Z" fill="#709F3B" />
        <path d="M28 70H68" stroke="#28543A" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
    expansion_1960s: (
      <>
        <circle cx="48" cy="48" r="36" fill="#4F8B45" fillOpacity="0.14" />
        <circle cx="32" cy="42" r="12" fill="#4F8B45" />
        <circle cx="64" cy="42" r="12" fill="#28543A" />
        <circle cx="48" cy="36" r="14" fill="#709F3B" />
        <path d="M32 54V68M48 50V68M64 54V68" stroke="#28543A" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    diversity_1980s: (
      <>
        <circle cx="48" cy="48" r="36" fill="#FF9638" fillOpacity="0.16" />
        <circle cx="36" cy="48" r="12" fill="#FFC928" />
        <circle cx="56" cy="42" r="12" fill="#FF9638" />
        <circle cx="50" cy="58" r="11" fill="#4F8B45" />
      </>
    ),
    fame_1990s: (
      <>
        <circle cx="48" cy="48" r="36" fill="#FFC928" fillOpacity="0.22" />
        <path d="M48 20L55 36L72 38L59 50L62 68L48 59L34 68L37 50L24 38L41 36L48 20Z" fill="#FF9638" stroke="#28543A" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
    festival_2022: (
      <>
        <circle cx="48" cy="48" r="36" fill="#FFC928" fillOpacity="0.24" />
        <rect x="26" y="30" width="44" height="38" rx="8" fill="#FFF9E9" stroke="#28543A" strokeWidth="2.5" />
        <path d="M26 42H70" stroke="#FF9638" strokeWidth="3" />
        <circle cx="48" cy="55" r="8" fill="#FFC928" />
        <path d="M36 24V34M60 24V34" stroke="#28543A" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
    present_symbol: (
      <>
        <circle cx="48" cy="48" r="36" fill="#28543A" fillOpacity="0.12" />
        <circle cx="48" cy="48" r="24" fill="#FFC928" fillOpacity="0.3" stroke="#28543A" strokeWidth="2.5" />
        <path d="M48 30C40 30 35 37 35 45C35 54 42 61 48 61C54 61 61 54 61 45C61 37 56 30 48 30Z" fill="#FF9638" />
        <path d="M49 30C54 24 62 24 65 29C60 34 53 34 49 30Z" fill="#4F8B45" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 96 96" fill="none" className="w-16 h-16 shrink-0" aria-hidden="true">
      {icons[id] || icons.present_symbol}
    </svg>
  );
}

export function EconomyIllustration({ id }: { id: 'income' | 'jobs' | 'trade' | 'exports' | 'tourism' }) {
  const drawings: Record<typeof id, React.ReactNode> = {
    income: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="24" fill="#FFC928" fillOpacity="0.18" />
        <circle cx="60" cy="62" r="24" fill="#FFC928" stroke="#28543A" strokeWidth="2.5" />
        <path d="M60 46V78M52 54H65C68 54 70 56 70 59C70 62 68 64 65 64H55C52 64 50 66 50 69C50 72 52 74 55 74H68" stroke="#28543A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M74 30C80 24 88 26 90 32C84 36 77 35 74 30Z" fill="#4F8B45" />
      </>
    ),
    jobs: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="24" fill="#4F8B45" fillOpacity="0.16" />
        <circle cx="46" cy="48" r="10" fill="#28543A" />
        <circle cx="74" cy="48" r="10" fill="#4F8B45" />
        <path d="M30 80C30 68 38 62 46 62C54 62 62 68 62 80" fill="#FF9638" />
        <path d="M58 80C58 68 66 62 74 62C82 62 90 68 90 80" fill="#FFC928" />
      </>
    ),
    trade: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="24" fill="#FF9638" fillOpacity="0.16" />
        <path d="M32 54H88L82 82H38L32 54Z" fill="#FFC928" stroke="#28543A" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M28 54L36 36H84L92 54" stroke="#4F8B45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="52" cy="46" r="6" fill="#FF9638" />
        <circle cx="68" cy="46" r="6" fill="#4F8B45" />
      </>
    ),
    exports: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="24" fill="#28543A" fillOpacity="0.1" />
        <circle cx="60" cy="56" r="24" stroke="#28543A" strokeWidth="2.5" fill="#FFF9E9" />
        <ellipse cx="60" cy="56" rx="11" ry="24" stroke="#4F8B45" strokeWidth="2" />
        <path d="M36 56H84" stroke="#4F8B45" strokeWidth="2" />
        <path d="M68 28L88 28L80 42" stroke="#FF9638" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    tourism: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="24" fill="#FFC928" fillOpacity="0.2" />
        <path d="M28 78L60 32L92 78H28Z" fill="#4F8B45" fillOpacity="0.22" stroke="#28543A" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="60" cy="58" r="10" fill="#FF9638" />
        <circle cx="78" cy="34" r="7" fill="#FFC928" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 120 120" fill="none" className="w-20 h-20 shrink-0" aria-hidden="true">
      {drawings[id]}
    </svg>
  );
}
