"use client";
import React, { memo, useState, useCallback } from 'react';
import { type CatalogProject } from '@/data/projectsCatalog';
import { GitHubActivityMatrix } from '@/components/sections/GitHubActivityMatrix';
import { GithubIcon } from '@/components/ui/StudioIcons';
import { ArrowUpRight } from 'lucide-react';

interface MoreWorkShelfProps {
  items: CatalogProject[];
}

interface StageVisualMeta {
  shellStyle: React.CSSProperties;
  accentColor: string;
}

function getStageVisualMeta(id: string): StageVisualMeta {
  switch (id) {
    case 'nooble':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 45%, #16362B 0%, #0E201A 65%, #091511 100%)',
        },
        accentColor: '#5EC2A6',
      };
    case 'runodeck':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 48%, #2E2010 0%, #20160B 66%, #140D06 100%)',
        },
        accentColor: '#E5A94C',
      };
    case 'opencode-setup':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 50%, #14222B 0%, #0D151B 68%, #080E12 100%)',
        },
        accentColor: '#7CB1E8',
      };
    case 'asus-power-plan':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 52% 46%, #241D13 0%, #16130E 66%, #0D0B08 100%)',
        },
        accentColor: '#E5A94C',
      };
    case 'xgbert-smtp-gateway':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 48%, #281519 0%, #161012 68%, #0C0809 100%)',
        },
        accentColor: '#F07A67',
      };
    case 'hand-sign-recognition':
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 48%, #152623 0%, #0E1816 68%, #080E0D 100%)',
        },
        accentColor: '#5EC2A6',
      };
    default:
      return {
        shellStyle: {
          background: 'radial-gradient(circle at 50% 48%, #1D2926 0%, #141C1A 68%, #0D1311 100%)',
        },
        accentColor: '#7CB1E8',
      };
  }
}

function CartridgeGlyph({ id, accentColor }: { id: string; accentColor: string }) {
  switch (id) {
    case 'opencode-setup':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <rect
            x="5"
            y="8"
            width="26"
            height="20"
            rx="2"
            fill="none"
            stroke="#96A59F"
            strokeWidth="1.6"
          />
          <rect
            x="10"
            y="12.5"
            width="16"
            height="11"
            rx="1"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <path d="M13 18h10" stroke="#F2F5F2" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'asus-power-plan':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path
            d="M6 12h24"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeDasharray="3 2.5"
            strokeLinecap="round"
          />
          <path
            d="M7 25 L14 16 L20 20 L29 14"
            fill="none"
            stroke="#F2F5F2"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'xgbert-smtp-gateway':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path
            d="M18 5 L28 9.5 V17.5 C28 23.5 23.8 28.4 18 30.5 C12.2 28.4 8 23.5 8 17.5 V9.5 Z"
            fill="none"
            stroke="#96A59F"
            strokeWidth="1.6"
          />
          <path
            d="M13 18 L17 21.5 L23.5 14"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hand-sign-recognition':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <rect x="6" y="7" width="7" height="7" rx="1" fill="none" stroke="#96A59F" strokeWidth="1.5" />
          <rect x="23" y="7" width="7" height="7" rx="1" fill="none" stroke={accentColor} strokeWidth="1.5" />
          <rect x="6" y="22" width="7" height="7" rx="1" fill="none" stroke="#96A59F" strokeWidth="1.5" />
          <rect x="23" y="22" width="7" height="7" rx="1" fill="none" stroke="#F2F5F2" strokeWidth="1.5" />
          <path d="M13 10.5h10M13 25.5h10M9.5 14v8M26.5 14v8" stroke="#4F5C57" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <rect
            x="6"
            y="8"
            width="24"
            height="20"
            rx="2"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <path
            d="M11 15l4 3-4 3M17 21h7"
            fill="none"
            stroke="#F2F5F2"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function MoreWorkStageArtwork({ item, accentColor }: { item: CatalogProject; accentColor: string }) {
  if (item.screenshotPath) {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <div className="relative w-full max-w-[460px] rounded-[2px] overflow-hidden border border-white/15 bg-[#0A1410] shadow-[0_18px_36px_rgba(0,0,0,0.42)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.screenshotPath}
            alt={`${item.title} interface preview`}
            width={960}
            height={600}
            decoding="async"
            className="w-full h-auto block object-cover"
          />
        </div>
        {item.iconPath && (
          <div
            style={{ backgroundColor: item.shellColor }}
            className="absolute bottom-4 left-4 w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden border border-white/25 shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.iconPath}
              alt={`${item.title} icon`}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    );
  }

  if (item.id === 'runodeck' && item.iconPath) {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <svg
          viewBox="0 0 440 240"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
          aria-hidden="true"
        >
          {/* Left 2x2 Tactile Macro Key Switch Grid */}
          <g stroke={accentColor} strokeOpacity="0.34" strokeWidth="1.2" fill="#2A1C0E" fillOpacity="0.45">
            <rect x="28" y="42" width="44" height="44" rx="4" />
            <rect x="80" y="42" width="44" height="44" rx="4" />
            <rect x="28" y="94" width="44" height="44" rx="4" />
            <rect x="80" y="94" width="44" height="44" rx="4" />
          </g>
          <g stroke={accentColor} strokeOpacity="0.48" strokeWidth="1" fill="none">
            <rect x="37" y="51" width="26" height="26" rx="2" />
            <rect x="89" y="51" width="26" height="26" rx="2" />
            <rect x="37" y="103" width="26" height="26" rx="2" />
            <rect x="89" y="103" width="26" height="26" rx="2" />
          </g>

          {/* Right Analog Thumbstick Crosshair + CoreAudio Mixer Bars */}
          <g stroke={accentColor} strokeOpacity="0.36" strokeWidth="1.2" fill="none">
            <circle cx="364" cy="94" r="38" />
            <circle cx="364" cy="94" r="18" strokeDasharray="3 3" />
            <line x1="318" y1="94" x2="410" y2="94" />
            <line x1="364" y1="48" x2="364" y2="140" />
          </g>
          <g fill={accentColor} fillOpacity="0.32">
            <rect x="326" y="162" width="12" height="36" rx="1" />
            <rect x="346" y="152" width="12" height="46" rx="1" />
            <rect x="366" y="170" width="12" height="28" rx="1" />
            <rect x="386" y="158" width="12" height="40" rx="1" />
          </g>
          <path
            d="M124 120 H326"
            stroke={accentColor}
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            className="more-dash-flow"
          />
        </svg>

        <div
          style={{ backgroundColor: item.shellColor }}
          className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-[24px] overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.45)] ring-1 ring-white/20"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.iconPath}
            alt={`${item.title} icon`}
            width={128}
            height={128}
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
        </div>
      </div>
    );
  }

  if (item.id === 'opencode-setup') {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <svg viewBox="0 0 440 240" className="w-full max-w-[420px] h-auto" aria-hidden="true">
          {/* Outer Host VS Code Workspace */}
          <rect
            x="24"
            y="24"
            width="392"
            height="192"
            rx="3"
            fill="#0A1116"
            stroke="#364A57"
            strokeWidth="1.4"
          />
          <line x1="24" y1="54" x2="416" y2="54" stroke="#253642" strokeWidth="1" />
          <text
            x="38"
            y="43"
            fill="#96A59F"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="1.2"
          >
            HOST WORKSPACE · VSCODE
          </text>

          {/* Isolated Docker Container Boundary */}
          <rect
            x="52"
            y="72"
            width="336"
            height="122"
            rx="3"
            fill="#111E27"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeDasharray="6 4"
            className="more-dash-flow"
          />
          <text
            x="68"
            y="94"
            fill={accentColor}
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
            fontWeight="700"
            letterSpacing="1.2"
          >
            DEVCONTAINER SANDBOX · ISOLATED MOUNT
          </text>

          <rect x="68" y="112" width="144" height="58" rx="2" fill="#0A131A" stroke="#2B4457" />
          <text x="80" y="136" fill="#DCE3DF" fontSize="11" fontFamily="var(--font-mono), monospace">
            /workspace (rw)
          </text>
          <text x="80" y="156" fill="#96A59F" fontSize="10" fontFamily="var(--font-mono), monospace">
            pinned tooling
          </text>

          <path
            d="M214 141 H248"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeDasharray="4 3"
            className="more-dash-flow"
          />
          <polygon points="246,136 254,141 246,146" fill={accentColor} />

          <rect x="256" y="112" width="116" height="58" rx="2" fill="#0A131A" stroke={accentColor} />
          <text x="270" y="136" fill="#F2F5F2" fontSize="11" fontFamily="var(--font-mono), monospace">
            agent-shell
          </text>
          <text x="270" y="156" fill={accentColor} fontSize="10" fontFamily="var(--font-mono), monospace">
            uid scoped
          </text>
        </svg>
      </div>
    );
  }

  if (item.id === 'asus-power-plan') {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <svg viewBox="0 0 440 240" className="w-full max-w-[420px] h-auto" aria-hidden="true">
          <rect x="24" y="24" width="392" height="192" rx="3" fill="#0F0D09" stroke="#3D3223" strokeWidth="1.4" />
          {/* Axis Grid */}
          <g stroke="#292218" strokeWidth="1">
            <line x1="64" y1="62" x2="394" y2="62" />
            <line x1="64" y1="104" x2="394" y2="104" />
            <line x1="64" y1="146" x2="394" y2="146" />
            <line x1="64" y1="184" x2="394" y2="184" />
          </g>
          {/* Firmware Cap Line */}
          <line
            x1="64"
            y1="104"
            x2="394"
            y2="104"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeDasharray="6 4"
            className="more-dash-flow"
          />
          <text x="38" y="108" fill={accentColor} fontSize="10" fontFamily="var(--font-mono), monospace">
            TDP
          </text>
          <text x="280" y="96" fill={accentColor} fontSize="10" fontFamily="var(--font-mono), monospace">
            WATTAGE CEILING CLAMP
          </text>

          {/* Clamped Power Curve */}
          <path
            d="M64 176 C 110 172, 134 114, 178 106 L 310 106 C 344 108, 366 144, 394 148"
            fill="none"
            stroke="#F2F5F2"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M142 106 C 165 72, 232 62, 290 106"
            fill="none"
            stroke="#687570"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <text x="64" y="48" fill="#DCE3DF" fontSize="10.5" fontFamily="var(--font-mono), monospace">
            CINNAMON EC GUARD · AMD STAPM / FAST / SLOW LIMIT
          </text>
        </svg>
      </div>
    );
  }

  if (item.id === 'xgbert-smtp-gateway') {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <svg viewBox="0 0 440 240" className="w-full max-w-[420px] h-auto" aria-hidden="true">
          <rect x="24" y="24" width="392" height="192" rx="3" fill="#100A0C" stroke="#42262C" strokeWidth="1.4" />
          <text x="40" y="48" fill="#DCE3DF" fontSize="10" fontFamily="var(--font-mono), monospace">
            DUAL-SERVICE MAIL INSPECTION PIPELINE
          </text>

          {/* Node 1: SMTP Gateway */}
          <rect x="40" y="84" width="102" height="68" rx="2" fill="#181012" stroke="#6E4E55" />
          <text x="52" y="112" fill="#F2F5F2" fontSize="11" fontFamily="var(--font-mono), monospace">
            SMTP GATE
          </text>
          <text x="52" y="132" fill="#96A59F" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            extract URLs
          </text>

          <path
            d="M142 118 H172"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeDasharray="4 3"
            className="more-dash-flow"
          />

          {/* Node 2: URL Classifier */}
          <rect x="174" y="76" width="114" height="84" rx="2" fill="#1D1215" stroke={accentColor} strokeWidth="1.6" />
          <text x="188" y="108" fill={accentColor} fontSize="11" fontFamily="var(--font-mono), monospace" fontWeight="700">
            URL ENGINE
          </text>
          <text x="188" y="128" fill="#DCE3DF" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            phishing score
          </text>
          <text x="188" y="144" fill="#96A59F" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            real-time check
          </text>

          {/* Outputs: Block vs Allow */}
          <path d="M288 102 H320" stroke={accentColor} strokeWidth="1.6" />
          <path d="M288 136 H320" stroke="#5EC2A6" strokeWidth="1.6" />
          <rect x="322" y="84" width="76" height="32" rx="2" fill="#2A1115" stroke={accentColor} />
          <text x="338" y="104" fill={accentColor} fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700">
            BLOCK
          </text>
          <rect x="322" y="124" width="76" height="32" rx="2" fill="#0F211B" stroke="#5EC2A6" />
          <text x="338" y="144" fill="#5EC2A6" fontSize="10.5" fontFamily="var(--font-mono), monospace" fontWeight="700">
            ALLOW
          </text>
        </svg>
      </div>
    );
  }

  if (item.id === 'hand-sign-recognition') {
    return (
      <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
        <svg viewBox="0 0 440 240" className="w-full max-w-[420px] h-auto" aria-hidden="true">
          <rect x="24" y="24" width="392" height="192" rx="3" fill="#0A1211" stroke="#263B37" strokeWidth="1.4" />
          <text x="40" y="48" fill="#DCE3DF" fontSize="10" fontFamily="var(--font-mono), monospace">
            CONVOLUTIONAL VISION PIPELINE · COLAB PROTOTYPE
          </text>

          {/* Webcam Frame Grid */}
          <rect x="40" y="76" width="84" height="84" rx="2" fill="#101E1B" stroke={accentColor} />
          <g stroke={accentColor} strokeOpacity="0.35" strokeWidth="1">
            <line x1="68" y1="76" x2="68" y2="160" />
            <line x1="96" y1="76" x2="96" y2="160" />
            <line x1="40" y1="104" x2="124" y2="104" />
            <line x1="40" y1="132" x2="124" y2="132" />
          </g>
          <text x="46" y="178" fill="#96A59F" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            WEBCAM ROI
          </text>

          {/* Feature Maps Stack */}
          <path d="M124 118 H162" stroke={accentColor} strokeWidth="1.5" strokeDasharray="4 3" className="more-dash-flow" />
          <rect x="164" y="80" width="32" height="76" rx="2" fill="#142823" stroke="#5EC2A6" />
          <rect x="206" y="88" width="32" height="60" rx="2" fill="#142823" stroke="#5EC2A6" strokeOpacity="0.75" />
          <rect x="248" y="96" width="32" height="44" rx="2" fill="#142823" stroke="#5EC2A6" strokeOpacity="0.55" />
          <text x="168" y="178" fill="#96A59F" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            CONV FEATURE MAPS
          </text>

          {/* Output Gesture Class */}
          <path d="M280 118 H314" stroke={accentColor} strokeWidth="1.5" strokeDasharray="4 3" className="more-dash-flow" />
          <rect x="316" y="90" width="82" height="56" rx="2" fill="#142622" stroke={accentColor} strokeWidth="1.6" />
          <text x="330" y="114" fill={accentColor} fontSize="11" fontFamily="var(--font-mono), monospace" fontWeight="700">
            SIGN CLASS
          </text>
          <text x="330" y="132" fill="#DCE3DF" fontSize="9.5" fontFamily="var(--font-mono), monospace">
            live predict
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full p-5 sm:p-6 flex items-center justify-center">
      <svg viewBox="0 0 440 240" className="w-full max-w-[420px] h-auto" aria-hidden="true">
        <rect x="28" y="34" width="384" height="172" rx="3" fill="#0F1513" stroke={accentColor} strokeOpacity="0.5" />
        <text x="48" y="64" fill={accentColor} fontSize="11" fontFamily="var(--font-mono), monospace">
          {item.tech[0] || item.category.toUpperCase()}
        </text>
        <text x="48" y="110" fill="#F2F5F2" fontSize="18" fontFamily="var(--font-display), sans-serif" fontWeight="700">
          {item.title}
        </text>
      </svg>
    </div>
  );
}

export const MoreWorkShelf = memo(function MoreWorkShelf({ items }: MoreWorkShelfProps) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === selectedId),
  );
  const activeItem = items[activeIdx] || items[0] || null;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (items.length <= 1) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = items[(activeIdx + 1) % items.length];
        if (next) setSelectedId(next.id);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = items[(activeIdx - 1 + items.length) % items.length];
        if (prev) setSelectedId(prev.id);
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (items[0]) setSelectedId(items[0].id);
      } else if (e.key === 'End') {
        e.preventDefault();
        const last = items[items.length - 1];
        if (last) setSelectedId(last.id);
      }
    },
    [activeIdx, items],
  );

  if (!activeItem) return null;

  const stageMeta = getStageVisualMeta(activeItem.id);

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#151E1C]">
          More Work &amp; Recent Repositories
        </h3>
        <span className="text-xs font-mono text-[#4F5C57]">Refreshed weekly from GitHub</span>
      </div>

      {/* Expansion Bench Chassis Matching the Primary NAS Enclosure */}
      <div className="bg-[#141C1A] border border-[#2C3935] rounded-[2px] p-2.5 shadow-[0_20px_40px_-18px_rgba(21,30,28,0.24)]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-1.5">
          {/* Left: Interactive Preview Bay + Spec Plate */}
          <div
            role="tabpanel"
            id={`more-panel-${activeItem.id}`}
            aria-labelledby={`more-tab-${activeItem.id}`}
            className="flex flex-col rounded-[2px] border border-[#2C3935] overflow-hidden bg-[#F5F7F4]"
          >
            <div
              style={stageMeta.shellStyle}
              className="relative min-h-[250px] sm:min-h-[285px] flex items-center justify-center overflow-hidden border-b border-[#2C3935]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[2px] border border-white/10"
              />
              <div key={activeItem.id} className="w-full h-full nas-spec-enter">
                <MoreWorkStageArtwork item={activeItem} accentColor={stageMeta.accentColor} />
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[#F5F7F4] flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-3xl text-[#151E1C] leading-[0.95]">
                    {activeItem.title}
                  </h4>
                  {activeItem.pushedLabel && (
                    <span className="text-xs font-mono text-[#4F5C57]">{activeItem.pushedLabel}</span>
                  )}
                </div>

                <p className="text-sm text-[#36423E] leading-relaxed">{activeItem.description}</p>
              </div>

              <div className="space-y-3.5">
                {activeItem.tech.length > 0 && (
                  <ul
                    className="flex flex-wrap gap-1.5"
                    aria-label={`${activeItem.title} technologies`}
                  >
                    {activeItem.tech.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="px-2.5 py-1 bg-[#D5DBD5]/85 text-[#151E1C] border border-[#B8C2BC] text-[11px] font-mono rounded-[2px]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5DBD5]">
                  <a
                    href={activeItem.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-3.5 border border-[#687570] bg-[#EDF0EC] hover:border-[#151E1C] hover:bg-[#151E1C] hover:text-[#F2F5F2] rounded-[2px] text-xs font-mono font-semibold uppercase tracking-wider text-[#151E1C] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>
                      {activeItem.sourceLabel === 'Google Colab Prototype' ? 'Open Colab' : 'View Source'}
                    </span>
                  </a>

                  {activeItem.liveUrl && (
                    <a
                      href={activeItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-btn-accent inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Cartridge Selector Ledger */}
          <div
            role="tablist"
            aria-label="More work and recent repositories"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="bg-[#E6EAE6] rounded-[2px] p-1.5 flex flex-col gap-1.5"
          >
            {items.map((item) => {
              const isSelected = item.id === activeItem.id;
              const itemMeta = getStageVisualMeta(item.id);
              return (
                <button
                  key={item.id}
                  id={`more-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`more-panel-${item.id}`}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full min-h-[70px] px-3.5 py-3 rounded-[2px] border text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5F7F4] border-[#151E1C] shadow-[0_6px_14px_-8px_rgba(21,30,28,0.22)]'
                      : 'bg-[#DCE2DC] border-[#B8C2BC] hover:bg-[#EDF0EC] hover:border-[#687570]'
                  }`}
                >
                  {item.iconPath ? (
                    <span
                      style={{ backgroundColor: item.shellColor }}
                      className="w-11 h-11 rounded-[9px] overflow-hidden shrink-0 ring-1 ring-black/15 shadow-[0_4px_10px_rgba(21,30,28,0.16)] flex items-center justify-center"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.iconPath}
                        alt=""
                        width={44}
                        height={44}
                        className="w-full h-full object-cover"
                      />
                    </span>
                  ) : (
                    <span
                      className="w-11 h-11 rounded-[4px] bg-[#151E1C] border border-[#2C3B37] shrink-0 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <CartridgeGlyph id={item.id} accentColor={itemMeta.accentColor} />
                    </span>
                  )}

                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm sm:text-[15px] font-bold tracking-tight ${
                          isSelected ? 'text-[#B83B28]' : 'text-[#151E1C]'
                        }`}
                      >
                        {item.title}
                      </span>
                      {item.tech[0] && (
                        <span className="px-1.5 py-0.5 bg-[#E6EAE6] border border-[#B8C2BC] text-[#36423E] text-[10px] font-mono rounded-[2px]">
                          {item.tech[0]}
                        </span>
                      )}
                      {item.pushedLabel && (
                        <span className="text-[11px] font-mono text-[#4F5C57] ml-auto">
                          {item.pushedLabel}
                        </span>
                      )}
                    </span>
                    <span className="block text-xs text-[#36423E] line-clamp-1">
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <GitHubActivityMatrix username="narcisoJavier" />
      </div>
    </div>
  );
});

export default MoreWorkShelf;
