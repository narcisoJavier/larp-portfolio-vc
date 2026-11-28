"use client";
import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';

interface ProjectKineticSchematicProps {
  projectId: string;
  tone?: 'dark' | 'light';
  variant?: 'compact' | 'stage';
}

export const ProjectKineticSchematic = memo(function ProjectKineticSchematic({
  projectId,
  tone = 'dark',
  variant = 'stage',
}: ProjectKineticSchematicProps) {
  const reduceMotion = useStableReducedMotion();
  const isCompact = variant === 'compact';

  const colors =
    tone === 'dark'
      ? {
          celadon: '#5EC2A6',
          cobalt: '#7CB1E8',
          amber: '#E5A94C',
          grid: '#2C3B37',
          ink: '#DCE3DF',
        }
      : {
          celadon: '#1C5949',
          cobalt: '#24496E',
          amber: '#8F5710',
          grid: '#B8C2BC',
          ink: '#151E1C',
        };

  if (projectId === 'geocradle') {
    const stroke = colors.celadon;
    return (
      <svg
        viewBox={isCompact ? '0 0 220 26' : '0 0 420 280'}
        aria-hidden="true"
        className={isCompact ? 'w-full h-6 overflow-visible' : 'w-full h-full'}
        fill="none"
      >
        {isCompact ? (
          <>
            <line x1="0" y1="13" x2="220" y2="13" stroke={colors.grid} strokeWidth="1" />
            <motion.path
              d="M 4 19 Q 55 5 110 15 T 216 9"
              stroke={stroke}
              strokeWidth="1.5"
              animate={reduceMotion ? undefined : { pathLength: [0.4, 1, 0.4], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="110" cy="14" r="3" fill={stroke} />
          </>
        ) : (
          <>
            {[1, 2, 3, 4].map((step) => (
              <line
                key={`v-${step}`}
                x1={step * 84}
                y1="16"
                x2={step * 84}
                y2="264"
                stroke={stroke}
                strokeOpacity="0.16"
                strokeWidth="0.75"
                strokeDasharray="3 5"
              />
            ))}
            {[1, 2, 3].map((step) => (
              <line
                key={`h-${step}`}
                x1="16"
                y1={step * 70}
                x2="404"
                y2={step * 70}
                stroke={stroke}
                strokeOpacity="0.16"
                strokeWidth="0.75"
                strokeDasharray="3 5"
              />
            ))}
            <motion.path
              d="M 62 155 C 82 78, 178 44, 248 66 C 318 88, 368 134, 344 192 C 320 242, 224 236, 152 222 C 92 210, 50 198, 62 155 Z"
              stroke="#6BE0B8"
              strokeOpacity="0.45"
              strokeWidth="1.3"
              animate={reduceMotion ? undefined : { scale: [1, 1.035, 1], opacity: [0.38, 0.65, 0.38] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '210px 140px' }}
            />
            <motion.path
              d="M 104 148 C 120 96, 188 74, 238 92 C 288 110, 314 144, 294 182 C 274 214, 198 206, 148 194 C 110 184, 96 172, 104 148 Z"
              stroke="#99F2D0"
              strokeOpacity="0.68"
              strokeWidth="1.35"
              animate={reduceMotion ? undefined : { scale: [1.02, 0.975, 1.02] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '210px 140px' }}
            />
          </>
        )}
      </svg>
    );
  }

  if (projectId === 'tether') {
    const stroke = colors.cobalt;
    return (
      <svg
        viewBox={isCompact ? '0 0 220 26' : '0 0 420 280'}
        aria-hidden="true"
        className={isCompact ? 'w-full h-6 overflow-visible' : 'w-full h-full'}
        fill="none"
      >
        {isCompact ? (
          <>
            <line x1="16" y1="13" x2="204" y2="13" stroke={colors.grid} strokeWidth="1.5" />
            <motion.line
              x1="16"
              y1="13"
              x2="204"
              y2="13"
              stroke={stroke}
              strokeWidth="1.5"
              strokeDasharray="6 6"
              animate={reduceMotion ? undefined : { strokeDashoffset: [24, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            />
            {[16, 110, 204].map((cx) => (
              <circle key={cx} cx={cx} cy="13" r="3.5" fill={stroke} />
            ))}
          </>
        ) : (
          <>
            <path
              d="M 46 140 C 118 74, 162 74, 210 140 C 258 206, 302 206, 374 140"
              stroke="rgba(148,197,255,0.22)"
              strokeWidth="1.6"
            />
            <motion.path
              d="M 46 140 C 118 74, 162 74, 210 140 C 258 206, 302 206, 374 140"
              stroke={stroke}
              strokeWidth="2"
              strokeOpacity="0.88"
              strokeDasharray="10 10"
              animate={reduceMotion ? undefined : { strokeDashoffset: [40, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}
      </svg>
    );
  }

  if (projectId === 'campus-nav') {
    const stroke = colors.cobalt;
    return (
      <svg
        viewBox={isCompact ? '0 0 220 26' : '0 0 420 280'}
        aria-hidden="true"
        className={isCompact ? 'w-full h-6 overflow-visible' : 'w-full h-full'}
        fill="none"
      >
        {isCompact ? (
          <>
            <polyline
              points="14,18 68,8 122,17 172,7 208,14"
              stroke={stroke}
              strokeWidth="1.4"
              strokeOpacity="0.55"
            />
            <motion.polyline
              points="14,18 68,8 122,17 172,7 208,14"
              stroke={stroke}
              strokeWidth="2"
              strokeDasharray="36 160"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -196] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            />
            {[
              [14, 18],
              [68, 8],
              [122, 17],
              [172, 7],
              [208, 14],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.8" fill={stroke} />
            ))}
          </>
        ) : (
          <>
            <motion.g
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '210px 140px' }}
            >
              <circle
                cx="210"
                cy="140"
                r="118"
                stroke="rgba(130,104,70,0.34)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle cx="210" cy="140" r="98" stroke="rgba(168,56,27,0.26)" strokeWidth="1" />
              <polygon points="210,18 218,128 210,140 202,128" fill="rgba(168,56,27,0.32)" />
              <polygon points="210,262 218,152 210,140 202,152" fill="rgba(21,30,28,0.16)" />
              <polygon points="332,140 222,148 210,140 222,132" fill="rgba(21,30,28,0.16)" />
              <polygon points="88,140 198,148 210,140 198,132" fill="rgba(21,30,28,0.16)" />
            </motion.g>
            <polyline
              points="56,204 128,82 218,162 294,72 366,174"
              stroke="rgba(21,30,28,0.18)"
              strokeWidth="1.4"
            />
            <motion.polyline
              points="56,204 128,82 218,162 294,72 366,174"
              stroke="#A8381B"
              strokeWidth="2.2"
              strokeDasharray="65 360"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -425] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx="218"
              cy="162"
              r="22"
              stroke="#24496E"
              strokeOpacity="0.55"
              strokeDasharray="5 4"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '218px 162px' }}
            />
          </>
        )}
      </svg>
    );
  }

  if (projectId === 'multitask-contextswitch') {
    const stroke = colors.amber;
    return (
      <svg
        viewBox={isCompact ? '0 0 220 26' : '0 0 420 280'}
        aria-hidden="true"
        className={isCompact ? 'w-full h-6 overflow-visible' : 'w-full h-full'}
        fill="none"
      >
        {isCompact ? (
          <>
            <rect x="8" y="5" width="84" height="16" rx="1" stroke={colors.grid} strokeWidth="1.2" />
            <rect x="128" y="5" width="84" height="16" rx="1" stroke={colors.grid} strokeWidth="1.2" />
            <motion.rect
              x="8"
              y="5"
              width="84"
              height="16"
              rx="1"
              stroke={stroke}
              strokeWidth="1.8"
              animate={reduceMotion ? undefined : { x: [0, 120, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        ) : (
          <>
            <rect
              x="44"
              y="46"
              width="192"
              height="126"
              rx="4"
              stroke="rgba(108,115,128,0.45)"
              strokeWidth="1.8"
              fill="rgba(108,115,128,0.08)"
            />
            <line x1="44" y1="68" x2="236" y2="68" stroke="rgba(108,115,128,0.4)" strokeWidth="1.2" />
            <rect
              x="184"
              y="98"
              width="192"
              height="126"
              rx="4"
              stroke="rgba(244,242,234,0.34)"
              strokeWidth="1.8"
              fill="rgba(244,242,234,0.04)"
            />
            <line x1="184" y1="120" x2="376" y2="120" stroke="rgba(244,242,234,0.28)" strokeWidth="1.2" />
            <motion.rect
              x="44"
              y="46"
              width="192"
              height="126"
              rx="4"
              stroke="#C9242B"
              strokeWidth="2.2"
              animate={reduceMotion ? undefined : { x: [0, 140, 0], y: [0, 52, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 326 168 L 354 168 M 345 159 L 355 168 L 345 177"
              stroke="#C9242B"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={reduceMotion ? undefined : { x: [0, 18, 0], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox={isCompact ? '0 0 220 26' : '0 0 420 280'}
      aria-hidden="true"
      className={isCompact ? 'w-full h-6' : 'w-full h-full'}
      fill="none"
    >
      <path
        d={isCompact ? 'M 0 18 Q 110 4 220 18' : 'M 20 190 Q 210 90 400 180'}
        stroke={colors.celadon}
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
    </svg>
  );
});

export default ProjectKineticSchematic;
