import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const HeroTrainIllustration: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-gradient-to-br from-[#E0F2FE] via-[#F8FAFC] to-[#FFEDD5] p-6 sm:p-8 shadow-lg">
      {/* Tilted hand-lettered note */}
      <div
        className="pointer-events-none absolute right-5 top-5 z-10 -rotate-3 rounded-xl border border-amber-300/80 bg-amber-50/95 px-3.5 py-1.5 shadow-sm"
        style={{ fontFamily: 'var(--font-hand)' }}
      >
        <span className="text-lg sm:text-xl font-bold text-[#0B192C]">
          Parbhani On a Faster Track 🚂
        </span>
      </div>

      <svg
        viewBox="0 0 640 400"
        className="w-full h-auto"
        role="img"
        aria-label="Modern express train arriving at Parbhani Junction sunrise platform with code brackets in the sky"
      >
        <defs>
          <linearGradient id="skySun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="55%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#FED7AA" />
          </linearGradient>
          <linearGradient id="trainBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0B192C" />
            <stop offset="65%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="640" height="300" rx="20" fill="url(#skySun)" />

        {/* Sunrise sun */}
        <circle cx="510" cy="110" r="48" fill="#FF5A1F" opacity="0.22" />
        <circle cx="510" cy="110" r="30" fill="#FF5A1F" opacity="0.45" />

        {/* Code brackets in the sky */}
        <g fill="#1A73E8" opacity="0.28" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          <text x="58" y="88" fontSize="34">&lt;/&gt;</text>
          <text x="230" y="65" fontSize="22">{`{ AI }`}</text>
          <text x="380" y="95" fontSize="26">&lt;PBN /&gt;</text>
        </g>

        {/* Distant station roof / skyline */}
        <path
          d="M0 245 L70 215 L150 245 L220 205 L310 245 L420 215 L520 245 L640 220 L640 295 L0 295 Z"
          fill="#CBD5E1"
          opacity="0.55"
        />

        {/* Platform */}
        <rect x="0" y="290" width="640" height="110" fill="#E2E8F0" />
        <rect x="0" y="290" width="640" height="8" fill="#F59E0B" />

        {/* Dashed train path */}
        <path
          d="M 20 355 Q 220 345 620 355"
          fill="none"
          stroke="#0B192C"
          strokeWidth="3"
          strokeDasharray="10 8"
          opacity="0.35"
        />

        {/* Express Train */}
        <motion.g
          initial={shouldReduceMotion ? false : { x: -160, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          {/* Train shadow */}
          <ellipse cx="320" cy="292" rx="220" ry="10" fill="#0B192C" opacity="0.18" />

          {/* Main streamlined coach + nose */}
          <path
            d="M 80 185 L 430 185 Q 515 185 555 245 Q 565 265 555 280 L 80 280 Q 65 280 65 265 L 65 200 Q 65 185 80 185 Z"
            fill="url(#trainBody)"
          />
          {/* Signal orange stripe */}
          <path
            d="M 65 248 L 557 248 L 552 262 L 65 262 Z"
            fill="#FF5A1F"
          />
          {/* Windshield */}
          <path
            d="M 455 198 L 510 198 Q 535 215 542 236 L 455 236 Z"
            fill="#38BDF8"
            opacity="0.9"
          />
          {/* Passenger windows */}
          <g fill="#E0F2FE">
            <rect x="95" y="202" width="48" height="30" rx="6" />
            <rect x="158" y="202" width="48" height="30" rx="6" />
            <rect x="221" y="202" width="48" height="30" rx="6" />
            <rect x="284" y="202" width="48" height="30" rx="6" />
            <rect x="347" y="202" width="48" height="30" rx="6" />
          </g>
          {/* Headlight */}
          <circle cx="545" cy="268" r="6" fill="#FDE047" />
          {/* Wheels */}
          <g fill="#0B192C" stroke="#94A3B8" strokeWidth="3">
            <circle cx="125" cy="284" r="11" />
            <circle cx="170" cy="284" r="11" />
            <circle cx="380" cy="284" r="11" />
            <circle cx="425" cy="284" r="11" />
          </g>
          {/* Train label */}
          <text
            x="95"
            y="258"
            fill="#FFFFFF"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            CODEFEST AI EXPRESS · 2026
          </text>
        </motion.g>
      </svg>
    </div>
  );
};

export const TrainWindowGraphic: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="relative rounded-[32px] border-[10px] border-[#0B192C] bg-gradient-to-b from-[#E0F2FE] via-[#F8FAFC] to-[#FFEDD5] p-6 shadow-xl">
    <div className="mb-4 flex items-center justify-between border-b border-[#0B192C]/10 pb-3">
      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B192C]/70">
        COACH CF-26 · WINDOW VIEW
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#16A34A]">
        ● ON TIME
      </span>
    </div>
    {children}
  </div>
);

export const NightStationSkyline: React.FC = () => (
  <svg
    viewBox="0 0 1200 180"
    className="w-full h-auto opacity-30 pointer-events-none select-none"
    aria-hidden="true"
  >
    <rect x="0" y="155" width="1200" height="4" fill="#FF5A1F" />
    <g fill="#1E293B">
      <rect x="40" y="75" width="70" height="80" rx="4" />
      <rect x="130" y="50" width="90" height="105" rx="4" />
      <rect x="240" y="90" width="60" height="65" rx="4" />
      <rect x="340" y="40" width="140" height="115" rx="6" />
      <rect x="520" y="80" width="80" height="75" rx="4" />
      <rect x="650" y="55" width="110" height="100" rx="4" />
      <rect x="810" y="70" width="95" height="85" rx="4" />
      <rect x="950" y="45" width="130" height="110" rx="4" />
    </g>
    {/* Glowing windows */}
    <g fill="#F59E0B" opacity="0.65">
      <rect x="148" y="68" width="12" height="14" rx="2" />
      <rect x="172" y="68" width="12" height="14" rx="2" />
      <rect x="365" y="62" width="16" height="18" rx="2" />
      <rect x="395" y="62" width="16" height="18" rx="2" />
      <rect x="425" y="62" width="16" height="18" rx="2" />
      <rect x="675" y="75" width="14" height="16" rx="2" />
      <rect x="975" y="65" width="16" height="18" rx="2" />
    </g>
  </svg>
);
