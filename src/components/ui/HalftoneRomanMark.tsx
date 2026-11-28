"use client";
import React, { memo } from 'react';

/**
 * Architectural Split-Lintel "III" emblem used across the sidebar rail, footer, and favicon.
 * Three equal-height upright vertical pillars with horizontal top lintel and bottom plinth
 * cleanly split across a 2+1 architectural kerf separating Pillars I-II from Pillar III.
 */
export const HalftoneRomanBadge = memo(function HalftoneRomanBadge({
  className = 'w-full h-full',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <g fill="currentColor">
        {/* Detached Top Lintel (2 + 1 split kerf between II and III) */}
        <rect x="21" y="23" width="49.5" height="8" rx="0.8" />
        <rect x="76" y="23" width="23" height="8" rx="0.8" />

        {/* Three Equal-Height Upright Pillars */}
        <rect x="27" y="36" width="13" height="48" rx="0.8" />
        <rect x="53.5" y="36" width="13" height="48" rx="0.8" />
        <rect x="80" y="36" width="13" height="48" rx="0.8" />

        {/* Detached Bottom Plinth (2 + 1 split kerf) */}
        <rect x="21" y="89" width="49.5" height="8" rx="0.8" />
        <rect x="76" y="89" width="23" height="8" rx="0.8" />
      </g>
    </svg>
  );
});

/**
 * Hero Architectural Split-Lintel "III" emblem displayed upper-right in HeroSection.
 * Pairs two upright wet-basalt pillars under a shared lintel with the vermilion third pillar
 * inside subtle architectural corner crop guides.
 */
export const HalftoneRomanHeroMark = memo(function HalftoneRomanHeroMark({
  onClick,
}: {
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Narciso III Javier — jump to Featured Projects"
      title="Featured Projects"
      className="group min-h-[44px] min-w-[44px] p-1.5 inline-flex items-center justify-center rounded-[2px] cursor-pointer focus-visible:outline-offset-2"
    >
      <svg
        viewBox="0 0 180 112"
        className="w-28 sm:w-36 lg:w-44 h-auto select-none overflow-visible"
        aria-hidden="true"
      >
        {/* Minimal corner registration crop marks */}
        <g stroke="#4F5C57" strokeOpacity="0.34" strokeWidth="0.9" fill="none">
          <path d="M 16 22 V 11 H 27" />
          <path d="M 153 11 H 164 V 22" />
          <path d="M 16 90 V 101 H 27" />
          <path d="M 153 101 H 164 V 90" />
        </g>

        {/* Pillars I & II + Left Lintel/Plinth (basalt) */}
        <g className="fill-[#151E1C] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
          <rect x="35" y="18" width="71" height="9" rx="0.8" />
          <rect x="43" y="33" width="18" height="46" rx="0.8" />
          <rect x="81" y="33" width="18" height="46" rx="0.8" />
          <rect x="35" y="85" width="71" height="9" rx="0.8" />
        </g>

        {/* Pillar III — "The Third" + Right Cap/Plinth (vermilion) */}
        <g className="fill-[#B83B28] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] delay-[40ms] group-hover:-translate-y-1">
          <rect x="113" y="18" width="32" height="9" rx="0.8" />
          <rect x="119" y="33" width="18" height="46" rx="0.8" />
          <rect x="127" y="42" width="2" height="28" fill="#EFF2EE" fillOpacity="0.88" />
          <rect x="113" y="85" width="32" height="9" rx="0.8" />
        </g>
      </svg>
    </button>
  );
});

export default HalftoneRomanBadge;