import React from 'react';
import {
  PENTASTUDIO_LOGO_GOLD_URL,
  PENTASTUDIO_LOGO_URL,
  PENTASTUDIO_LOGO_WHITE_URL,
  type MockupCategory,
  type VectorMockupVariant,
} from '../data/mockups';

interface StudioVectorMockupProps {
  variant?: VectorMockupVariant;
  category?: Exclude<MockupCategory, 'Semua'>;
  title?: string;
}

export const StudioVectorMockup: React.FC<StudioVectorMockupProps> = ({
  variant,
  category,
}) => {
  const resolvedVariant: VectorMockupVariant =
    variant ||
    (category === 'Kaos'
      ? 'kaos-boxy-back'
      : category === 'Gelas Mug'
        ? 'mug-enamel-duo'
        : category === 'Topi'
          ? 'topi-trucker-mesh'
          : category === 'ID Card'
            ? 'idcard-acrylic'
            : 'logo-brass-seal');

  if (resolvedVariant === 'kaos-boxy-back') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full select-none"
        role="img"
        aria-label="Ilustrasi studio kaos boxy tampilan belakang dengan logo Penta Studio"
      >
        <defs>
          <linearGradient id="studio-bg-tee" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3F4F6" />
            <stop offset="100%" stopColor="#E5E7EB" />
          </linearGradient>
          <linearGradient id="tee-fabric" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#262930" />
            <stop offset="55%" stopColor="#1A1D23" />
            <stop offset="100%" stopColor="#111318" />
          </linearGradient>
          <filter id="soft-shadow-tee" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="10" dy="16" stdDeviation="12" floodColor="#111827" floodOpacity="0.16" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="url(#studio-bg-tee)" />
        <polygon points="0,0 165,0 60,300 0,300" fill="#FFFFFF" opacity="0.38" />
        <g filter="url(#soft-shadow-tee)">
          <path
            d="M152 46 Q200 62 248 46 L296 64 L344 128 L296 154 L276 122 L276 262 L124 262 L124 122 L104 154 L56 128 L104 64 Z"
            fill="url(#tee-fabric)"
          />
          <path
            d="M152 46 Q200 65 248 46 Q244 58 200 72 Q156 58 152 46 Z"
            fill="#14161B"
            stroke="#374151"
            strokeWidth="0.8"
          />
          <path d="M124 252 H276" stroke="#374151" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          {/* Woven neck tag */}
          <rect x="184" y="66" width="32" height="16" rx="1.5" fill="#F9FAFB" />
          <image
            href={PENTASTUDIO_LOGO_URL}
            x="187"
            y="68"
            width="26"
            height="12"
            preserveAspectRatio="xMidYMid meet"
          />
          {/* Back graphic Smart Object with Penta Studio logo */}
          <image
            href={PENTASTUDIO_LOGO_WHITE_URL}
            x="156"
            y="126"
            width="88"
            height="49"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.92"
          />
        </g>
      </svg>
    );
  }

  if (resolvedVariant === 'mug-enamel-duo') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full select-none"
        role="img"
        aria-label="Ilustrasi studio mug enamel ganda dengan logo Penta Studio"
      >
        <defs>
          <linearGradient id="studio-bg-mug" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5F5F4" />
            <stop offset="100%" stopColor="#E7E5E4" />
          </linearGradient>
          <linearGradient id="enamel-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F9FAFB" />
            <stop offset="35%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#E5E7EB" />
            <stop offset="100%" stopColor="#D1D5DB" />
          </linearGradient>
          <linearGradient id="pedestal-stone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E5E7EB" />
            <stop offset="100%" stopColor="#D1D5DB" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#studio-bg-mug)" />
        <rect x="0" y="218" width="400" height="82" fill="url(#pedestal-stone)" />
        <line x1="0" y1="218" x2="400" y2="218" stroke="#CBD5E1" strokeWidth="1" />
        <ellipse cx="152" cy="236" rx="58" ry="10" fill="#111827" opacity="0.14" />
        <ellipse cx="268" cy="244" rx="54" ry="9" fill="#111827" opacity="0.11" />
        {/* Back Mug */}
        <g transform="translate(216, 86)">
          <path
            d="M92 32 C114 32 114 96 92 96"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M92 32 C114 32 114 96 92 96"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="6" y="16" width="88" height="132" rx="10" fill="#1E293B" />
          <ellipse cx="50" cy="16" rx="44" ry="9" fill="#334155" stroke="#94A3B8" strokeWidth="3" />
          <image
            href={PENTASTUDIO_LOGO_WHITE_URL}
            x="24"
            y="66"
            width="52"
            height="29"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.9"
          />
        </g>
        {/* Front Mug */}
        <g transform="translate(94, 96)">
          <path
            d="M10 34 C-16 34 -16 102 10 102"
            fill="none"
            stroke="#F3F4F6"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M10 34 C-16 34 -16 102 10 102"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="8" y="14" width="96" height="126" rx="11" fill="url(#enamel-body)" />
          <ellipse cx="56" cy="14" rx="48" ry="9" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="3.5" />
          <image
            href={PENTASTUDIO_LOGO_URL}
            x="24"
            y="62"
            width="64"
            height="36"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.92"
          />
        </g>
      </svg>
    );
  }

  if (resolvedVariant === 'topi-trucker-mesh') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full select-none"
        role="img"
        aria-label="Ilustrasi studio topi trucker mesh dengan logo Penta Studio"
      >
        <defs>
          <linearGradient id="studio-bg-cap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3F4F6" />
            <stop offset="100%" stopColor="#E5E7EB" />
          </linearGradient>
          <linearGradient id="cap-foam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E5E7EB" />
          </linearGradient>
          <pattern id="mesh-pattern" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill="#374151" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#studio-bg-cap)" />
        <polygon points="75,222 325,222 355,295 45,295" fill="#D1D5DB" />
        <rect x="75" y="222" width="250" height="78" fill="#E5E7EB" />
        <ellipse cx="200" cy="222" rx="95" ry="12" fill="#111827" opacity="0.14" />
        <g transform="translate(88, 64)">
          <path d="M126 12 C188 12 214 68 214 114 L126 114 Z" fill="#1F2937" />
          <path d="M126 12 C188 12 214 68 214 114 L126 114 Z" fill="url(#mesh-pattern)" opacity="0.7" />
          <path d="M36 114 C36 52 72 12 126 12 C142 46 144 82 138 114 Z" fill="url(#cap-foam)" stroke="#D1D5DB" strokeWidth="1" />
          <ellipse cx="122" cy="11" rx="7" ry="4" fill="#1F2937" />
          <path d="M36 112 C2 124 -8 142 18 148 C62 156 122 142 146 114 Z" fill="#125272" />
          <path d="M22 136 C60 144 106 135 134 116" fill="none" stroke="#93C5FD" strokeWidth="0.9" opacity="0.5" />
          <image
            href={PENTASTUDIO_LOGO_URL}
            x="60"
            y="48"
            width="62"
            height="35"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.94"
          />
        </g>
      </svg>
    );
  }

  if (resolvedVariant === 'idcard-acrylic') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full select-none"
        role="img"
        aria-label="Ilustrasi studio access card akrilik frosted dengan logo Penta Studio"
      >
        <defs>
          <linearGradient id="bg-acrylic" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFF1F5" />
            <stop offset="100%" stopColor="#DCE1EA" />
          </linearGradient>
          <linearGradient id="card-frost" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#F8FAFC" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.82" />
          </linearGradient>
          <filter id="card-drop" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="12" dy="18" stdDeviation="14" floodColor="#0F172A" floodOpacity="0.16" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="url(#bg-acrylic)" />
        <rect x="115" y="135" width="170" height="34" rx="4" fill="#125272" opacity="0.2" transform="rotate(-12 200 150)" />
        <circle cx="244" cy="186" r="28" fill="#EA580C" opacity="0.18" />
        <g transform="rotate(-8 200 150)" filter="url(#card-drop)">
          <rect x="136" y="48" width="128" height="202" rx="12" fill="url(#card-frost)" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="191" y="60" width="18" height="7" rx="3.5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="200" cy="40" r="13" fill="none" stroke="#64748B" strokeWidth="3" />
          <rect x="197" y="45" width="6" height="19" rx="2" fill="#94A3B8" />
          <image
            href={PENTASTUDIO_LOGO_URL}
            x="154"
            y="108"
            width="92"
            height="52"
            preserveAspectRatio="xMidYMid meet"
            opacity="0.92"
          />
          <line x1="154" y1="226" x2="212" y2="226" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="154" y1="234" x2="192" y2="234" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // logo-brass-seal
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full select-none"
      role="img"
      aria-label="Ilustrasi studio logo foil dan stempel kuningan 3D Penta Studio"
    >
      <defs>
        <linearGradient id="bg-slate-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1F2937" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
        <linearGradient id="brass-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="45%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <filter id="brass-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="8" dy="14" stdDeviation="10" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>
      <rect width="400" height="300" fill="url(#bg-slate-dark)" />
      <polygon points="0,0 240,0 110,300 0,300" fill="#FFFFFF" opacity="0.04" />
      <g filter="url(#brass-shadow)">
        <circle cx="200" cy="150" r="78" fill="#18181B" stroke="url(#brass-grad)" strokeWidth="4" />
        <circle cx="200" cy="150" r="64" fill="none" stroke="url(#brass-grad)" strokeWidth="1.2" strokeDasharray="3 4" />
        <image
          href={PENTASTUDIO_LOGO_GOLD_URL}
          x="148"
          y="120"
          width="104"
          height="60"
          preserveAspectRatio="xMidYMid meet"
        />
      </g>
      <path d="M96 64 H110 M96 64 V78" stroke="#6B7280" strokeWidth="1" />
      <path d="M304 64 H290 M304 64 V78" stroke="#6B7280" strokeWidth="1" />
      <path d="M96 236 H110 M96 236 V222" stroke="#6B7280" strokeWidth="1" />
      <path d="M304 236 H290 M304 236 V222" stroke="#6B7280" strokeWidth="1" />
    </svg>
  );
};
