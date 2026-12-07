/* ==========================================================================
   ONDA OS // 2003 — Bespoke 2007 Windows Vista Aero Desktop Icons
   Uses React useId() so every SVG gradient ID is globally unique across
   Desktop, Start Menu, Taskbar, and Window Titlebars (zero ID collisions!).
   ========================================================================== */

import React, { useId } from 'react';

interface Props {
  appId: string;
  size?: number;
}

export const DesktopIconArt: React.FC<Props> = ({ appId, size = 46 }) => {
  const uid = useId().replace(/:/g, '');
  const s = { width: size, height: size, flexShrink: 0 as const };

  switch (appId) {
    /* 1. MyNokia_Winamp — Glossy Symbian Nokia Handset w/ Green Phosphor Screen */
    case 'winamp':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-nb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f6c82" />
              <stop offset="50%" stopColor="#1b2a38" />
              <stop offset="100%" stopColor="#0a121a" />
            </linearGradient>
            <linearGradient id={`${uid}-ng`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="16" y="4" width="32" height="56" rx="9" fill={`url(#${uid}-nb)`} stroke="#9cd8f5" strokeWidth="1.6" />
          <rect x="18" y="6" width="28" height="22" rx="7" fill={`url(#${uid}-ng)`} />
          <rect x="26" y="8" width="12" height="2.4" rx="1.2" fill="#0d161f" />
          <rect x="20" y="13" width="24" height="19" rx="3" fill="#0c2614" stroke="#38ff14" strokeWidth="1.2" />
          <rect x="23" y="24" width="3" height="5" fill="#38ff14" />
          <rect x="27.5" y="19" width="3" height="10" fill="#4cd4ff" />
          <rect x="32" y="16" width="3" height="13" fill="#38ff14" />
          <rect x="36.5" y="21" width="3" height="8" fill="#ff2b3d" />
          <rect x="22" y="36" width="20" height="4" rx="2" fill="#4cd4ff" opacity="0.85" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={22 + c * 7} y={43 + r * 4.6} width="5.2" height="3.2" rx="1" fill="#b9def2" opacity="0.82" />
            ))
          )}
        </svg>
      );

    /* 2. KIDSCRY2DAY.iso — Glossy Iridescent Optical CD/DVD-R Disc */
    case 'kidscry':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-cg`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e8f9ff" />
              <stop offset="35%" stopColor="#4cd4ff" />
              <stop offset="70%" stopColor="#146c9e" />
              <stop offset="100%" stopColor="#092942" />
            </radialGradient>
            <linearGradient id={`${uid}-cs`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff6b78" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#38ff14" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="27" fill={`url(#${uid}-cg)`} stroke="#cceeff" strokeWidth="1.8" />
          <path d="M12 16 L32 32 L54 22 A27 27 0 0 0 12 16 Z" fill={`url(#${uid}-cs)`} opacity="0.55" />
          <path d="M52 48 L32 32 L10 42 A27 27 0 0 0 52 48 Z" fill={`url(#${uid}-cs)`} opacity="0.35" />
          <circle cx="32" cy="32" r="11" fill="rgba(225,246,255,0.45)" stroke="#fff" strokeWidth="1" />
          <circle cx="32" cy="32" r="5.2" fill="#06101a" stroke="#9ad8f8" strokeWidth="1.2" />
          <text x="32" y="16" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" fontFamily="serif">KC2D</text>
        </svg>
      );

    /* 3. На сидюках — Translucent Vista Folder with Peeking Disc & Cover */
    case 'explorer':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-fb`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65c4ee" />
              <stop offset="100%" stopColor="#1a5c85" />
            </linearGradient>
            <linearGradient id={`${uid}-ff`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a7e6ff" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#3ca8dc" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#135982" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path d="M6 14 Q6 10 10 10 L24 10 L29 15 L54 15 Q58 15 58 19 L58 51 Q58 55 54 55 L10 55 Q6 55 6 51 Z" fill={`url(#${uid}-fb)`} stroke="#b8e9ff" strokeWidth="1.3" />
          <rect x="14" y="17" width="22" height="22" rx="2" fill="#f3f8fc" stroke="#3c607a" strokeWidth="1" transform="rotate(-7 25 28)" />
          <circle cx="40" cy="28" r="11" fill="#8edfff" stroke="#fff" strokeWidth="1.2" />
          <circle cx="40" cy="28" r="3" fill="#0a1c2b" />
          <path d="M5 27 Q5 24 9 24 L55 24 Q59 24 59 27 L56 52 Q56 55 52 55 L12 55 Q8 55 8 52 Z" fill={`url(#${uid}-ff)`} stroke="#d9f4ff" strokeWidth="1.2" />
          <path d="M9 26 L55 26 L54 34 Q32 39 10 34 Z" fill="#ffffff" opacity="0.28" />
        </svg>
      );

    /* 4. Досье 2003 — Vista .CHM Compiled Encyclopedia Book */
    case 'dossier':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-bk`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2c7fb0" />
              <stop offset="100%" stopColor="#0d2940" />
            </linearGradient>
          </defs>
          <rect x="11" y="7" width="42" height="50" rx="5" fill={`url(#${uid}-bk)`} stroke="#a8e2ff" strokeWidth="1.6" />
          <rect x="11" y="7" width="9" height="50" rx="3" fill="#081a2a" />
          <rect x="24" y="14" width="24" height="14" rx="2" fill="#e8f5ff" opacity="0.92" />
          <text x="36" y="24" textAnchor="middle" fill="#0a2033" fontSize="8.5" fontWeight="700" fontFamily="monospace">2003</text>
          <line x1="24" y1="35" x2="46" y2="35" stroke="#7dd8ff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="24" y1="41" x2="42" y2="41" stroke="#7dd8ff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <circle cx="46" cy="48" r="7" fill="#ff2b3d" stroke="#fff" strokeWidth="1.3" />
          <text x="46" y="51" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">?</text>
        </svg>
      );

    /* 5. Фотоархив — Vista Photo Gallery Polaroid Stack */
    case 'photos':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <rect x="7" y="11" width="38" height="42" rx="3" fill="#dce8f2" stroke="#62839c" strokeWidth="1.3" transform="rotate(-9 26 32)" />
          <rect x="16" y="11" width="40" height="44" rx="3" fill="#f6fbff" stroke="#8cb6d4" strokeWidth="1.4" transform="rotate(4 36 33)" />
          <rect x="20" y="16" width="32" height="27" rx="1.5" fill="#133852" transform="rotate(4 36 33)" />
          <circle cx="29" cy="24" r="4" fill="#ff3c4d" />
          <path d="M20 41 L31 28 L39 36 L44 31 L52 42 Z" fill="#4cd4ff" opacity="0.88" transform="rotate(4 36 33)" />
        </svg>
      );

    /* 6. wonderland33 — Folded Cartography Map with Red Pin */
    case 'wonderland':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <polygon points="7,14 23,9 41,15 57,10 57,50 41,55 23,49 7,54" fill="#f2f6f9" stroke="#7ea8c4" strokeWidth="1.6" />
          <line x1="23" y1="9" x2="23" y2="49" stroke="#b9cfde" strokeWidth="1.2" />
          <line x1="41" y1="15" x2="41" y2="55" stroke="#b9cfde" strokeWidth="1.2" />
          <path d="M14 42 Q26 26 34 36 T49 22" fill="none" stroke="#185980" strokeWidth="2.2" strokeDasharray="3 3" />
          <circle cx="48" cy="21" r="6" fill="#ff2b3d" stroke="#fff" strokeWidth="1.4" />
          <circle cx="48" cy="21" r="2" fill="#fff" />
        </svg>
      );

    /* 7. Консоль [~] — Source Engine / Linux Terminal */
    case 'console':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <rect x="6" y="10" width="52" height="44" rx="6" fill="#071209" stroke="#38ff14" strokeWidth="1.8" />
          <rect x="6" y="10" width="52" height="10" rx="5" fill="#123018" />
          <circle cx="14" cy="15" r="2" fill="#ff2b3d" />
          <circle cx="21" cy="15" r="2" fill="#f5d142" />
          <circle cx="28" cy="15" r="2" fill="#38ff14" />
          <text x="14" y="38" fill="#38ff14" fontSize="16" fontWeight="700" fontFamily="monospace">&gt;_</text>
          <rect x="36" y="34" width="12" height="3" fill="#4cd4ff" opacity="0.8" />
        </svg>
      );

    /* 8. type_0 Studio — Graphic Designer Artboard + Skull Stamp */
    case 'studio':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-st`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b242d" />
              <stop offset="100%" stopColor="#090d12" />
            </linearGradient>
          </defs>
          <rect x="7" y="7" width="50" height="50" rx="7" fill={`url(#${uid}-st)`} stroke="#ff5c6c" strokeWidth="1.7" />
          <rect x="13" y="13" width="38" height="28" rx="3" fill="#eef5fa" />
          <circle cx="32" cy="25" r="7.5" fill="#ff2b3d" />
          <circle cx="29.5" cy="24.5" r="1.7" fill="#090d12" />
          <circle cx="34.5" cy="24.5" r="1.7" fill="#090d12" />
          <line x1="22" y1="34" x2="42" y2="20" stroke="#ff2b3d" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="20" x2="42" y2="34" stroke="#ff2b3d" strokeWidth="2.5" strokeLinecap="round" />
          <text x="32" y="51" textAnchor="middle" fill="#4cd4ff" fontSize="8.5" fontWeight="700" fontFamily="monospace">type_0</text>
        </svg>
      );

    /* 9. TG #2016 — Retro 2016 Messenger / Telegram Feed */
    case 'telegram':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-tg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5ed7ff" />
              <stop offset="100%" stopColor="#126ea6" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="31" r="25" fill={`url(#${uid}-tg)`} stroke="#d0f1ff" strokeWidth="1.7" />
          <path d="M18 31 L45 20 L39 43 L31 36 L26 40 L27 33 Z" fill="#ffffff" />
          <rect x="33" y="42" width="26" height="14" rx="7" fill="#ff2b3d" stroke="#fff" strokeWidth="1.3" />
          <text x="46" y="52" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" fontFamily="monospace">2016</text>
        </svg>
      );

    /* 10. Зомби.txt — Plants vs. Zombies Parchment Note */
    case 'zombies':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <path d="M13 8 L45 8 L52 16 L52 56 L13 56 Z" fill="#f2e4b3" stroke="#9c8340" strokeWidth="1.6" />
          <path d="M45 8 L45 16 L52 16" fill="#d4bf7a" stroke="#9c8340" strokeWidth="1.2" />
          <line x1="19" y1="23" x2="44" y2="23" stroke="#423718" strokeWidth="2" />
          <line x1="19" y1="30" x2="46" y2="30" stroke="#423718" strokeWidth="2" />
          <line x1="19" y1="37" x2="39" y2="37" stroke="#423718" strokeWidth="2" />
          <rect x="20" y="43" width="22" height="7" rx="2" fill="#2c9c20" />
          <text x="31" y="48.5" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="700" fontFamily="monospace">ZOMBIE</text>
        </svg>
      );

    /* 11. Кодекс пасхалок — Glowing Crimson ONDA Skull Crest */
    case 'codex':
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-cx`} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#ff5e6e" />
              <stop offset="65%" stopColor="#c41225" />
              <stop offset="100%" stopColor="#42050c" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="12" fill={`url(#${uid}-cx)`} stroke="#ff9ea8" strokeWidth="1.7" />
          <line x1="18" y1="46" x2="46" y2="18" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" opacity="0.88" />
          <line x1="18" y1="18" x2="46" y2="46" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" opacity="0.88" />
          <circle cx="32" cy="29" r="12" fill="#fff" />
          <rect x="26" y="37" width="12" height="7" rx="2.5" fill="#fff" />
          <circle cx="27.5" cy="28.5" r="2.7" fill="#180407" />
          <circle cx="36.5" cy="28.5" r="2.7" fill="#180407" />
          <rect x="30.8" y="32.5" width="2.4" height="3.2" rx="1" fill="#180407" />
        </svg>
      );

    /* 12. Корзина — Translucent Vista Glass Recycle Bin with Green Skull */
    case 'recycle':
    default:
      return (
        <svg viewBox="0 0 64 64" style={s} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8f4ff" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#468fb8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0f283d" stopOpacity="0.82" />
            </linearGradient>
          </defs>
          <circle cx="33" cy="20" r="9" fill="#38ff14" opacity="0.92" />
          <circle cx="30" cy="19.5" r="2" fill="#061208" />
          <circle cx="36" cy="19.5" r="2" fill="#061208" />
          <path d="M13 20 L51 20 L46 56 Q45.5 59 42 59 L22 59 Q18.5 59 18 56 Z" fill={`url(#${uid}-bg)`} stroke="#c7edff" strokeWidth="1.6" />
          <ellipse cx="32" cy="20" rx="19" ry="4" fill="rgba(220,248,255,0.45)" stroke="#d9f4ff" strokeWidth="1.2" />
          <line x1="24" y1="28" x2="25.5" y2="52" stroke="#ffffff" strokeWidth="1.6" opacity="0.4" />
          <line x1="32" y1="28" x2="32" y2="52" stroke="#ffffff" strokeWidth="1.6" opacity="0.45" />
          <line x1="40" y1="28" x2="38.5" y2="52" stroke="#ffffff" strokeWidth="1.6" opacity="0.4" />
        </svg>
      );
  }
};
