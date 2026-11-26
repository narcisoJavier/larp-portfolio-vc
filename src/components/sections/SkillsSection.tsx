"use client";
import React, { memo, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { containerVariants, cardVariants, headingVariants } from './shared';
import { GithubIcon } from '@/components/ui/StudioIcons';

interface ProofLedgerRow {
  domain: string;
  tools: string[];
  projectName: string;
  repoUrl: string;
  evidenceSummary: string;
  glazeLight: string;
  glazeDarkText: string;
}

const STACK_PROOF_LEDGER: ProofLedgerRow[] = [
  {
    domain: 'Systems & Concurrent Backend',
    tools: ['Go', 'Node.js', 'PHP', 'Docker Compose', 'MySQL', 'REST APIs'],
    projectName: 'Campus Navigator CS312',
    repoUrl: 'https://github.com/narcisoJavier/WebDev_Campus-Navigator_CS312',
    evidenceSummary:
      'Thread-safe Go Dijkstra routing service with role and accessibility rules inside a Docker Compose stack.',
    glazeLight: '#24496E',
    glazeDarkText: '#7CB1E8',
  },
  {
    domain: 'Mobile Networking & Encryption',
    tools: ['Flutter', 'Dart', 'SSH', 'SFTP', 'Tailscale', 'Android Keystore'],
    projectName: 'Tether',
    repoUrl: 'https://github.com/narcisoJavier/Tether',
    evidenceSummary:
      'Android-first VT100 terminal, SFTP, port forwarding, and embedded Tailscale mesh client with Keystore credentials.',
    glazeLight: '#B83B28',
    glazeDarkText: '#F07A67',
  },
  {
    domain: 'Web Interfaces & Geospatial Mapping',
    tools: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'Next.js',
      'Vite',
      'Leaflet.js',
      'Tailwind CSS',
      'Supabase',
    ],
    projectName: 'geoCradle',
    repoUrl: 'https://github.com/narcisoJavier/geoCradle',
    evidenceSummary:
      'Browser-based Cordillera watershed viewer rendering 13 basins via PMTiles, GeoJSON, and Supabase.',
    glazeLight: '#1C5949',
    glazeDarkText: '#5EC2A6',
  },
  {
    domain: 'Desktop Automation & Containers',
    tools: [
      'Python',
      'PyQt6',
      'Docker',
      'Linux / Bash',
      'VS Code Dev Containers',
      'C++',
      'SQL',
      'Git & GitHub',
    ],
    projectName: 'MultiTask ContextSwitch & DevContainers',
    repoUrl: 'https://github.com/narcisoJavier/MultiTask_ContextSwitch',
    evidenceSummary:
      'Win32 window-state monitor with global hotkeys alongside documented non-root Dev Container setups.',
    glazeLight: '#8F5710',
    glazeDarkText: '#E5A94C',
  },
];

export const SkillsSection = memo(function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string>('Go');

  const activeRow = useMemo(
    () => STACK_PROOF_LEDGER.find((row) => row.tools.includes(selectedSkill)) || STACK_PROOF_LEDGER[0],
    [selectedSkill],
  );

  const activeDescription =
    resumeData.skillDescriptions[selectedSkill] || activeRow.evidenceSummary;

  return (
    <section
      id="skills"
      className="scroll-mt-20 w-full border-b border-[#B8C2BC] bg-[#D5DBD5]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12"
      >
        {/* Header */}
        <motion.div
          variants={headingVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#98A49E] pb-6"
        >
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#B83B28] font-semibold">
              Kiln Ledger
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#151E1C]">
              Stack in Production
            </h2>
          </div>
          <p className="text-sm text-[#36423E] max-w-md">
            Select any stoneware tile to fire the wet-basalt inspector and trace it to a public
            repository.
          </p>
        </motion.div>

        {/* Unified Interactive Kiln Wall: Desktop Sticky Basalt Proof Console + Ceramic Slabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Proof Console */}
          <motion.div
            variants={cardVariants}
            aria-live="polite"
            className="hidden lg:block lg:col-span-5 lg:sticky lg:top-8 bg-[#151E1C] text-[#F2F5F2] border border-[#2C3B37] p-7 sm:p-8 rounded-[2px] shadow-[0_18px_36px_-18px_rgba(21,30,28,0.45)] space-y-6"
          >
            <div className="space-y-2">
              <p
                className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] font-semibold"
                style={{ color: activeRow.glazeDarkText }}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: activeRow.glazeDarkText }}
                />
                <span>{activeRow.domain}</span>
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#F2F5F2]">
                {selectedSkill}
              </h3>
            </div>

            <p className="text-sm sm:text-[15px] text-[#DCE3DF] leading-relaxed">
              {activeDescription}
            </p>

            {/* Verified Repository Evidence Block */}
            <div className="bg-[#1D2926] border border-[#2C3B37] p-4 rounded-[2px] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#96A59F]">
                  Verified Repository
                </span>
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: activeRow.glazeDarkText }}
                />
              </div>

              <p className="text-base font-bold text-[#F2F5F2] tracking-tight">
                {activeRow.projectName}
              </p>
              <p className="text-xs text-[#BCC6C1] leading-relaxed">{activeRow.evidenceSummary}</p>

              <div className="pt-1">
                <a
                  href={activeRow.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Inspect repository</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Cols: Four Ceramic Domain Slabs */}
          <div className="lg:col-span-7 space-y-5">
            {STACK_PROOF_LEDGER.map((row) => {
              const ownsSelected = activeRow.domain === row.domain;
              return (
                <motion.div
                  key={row.domain}
                  variants={cardVariants}
                  className={`ceramic-glazed p-5 sm:p-6 rounded-[2px] space-y-4 ${
                    ownsSelected ? '!border-[#151E1C]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D5DBD5] pb-3">
                    <h3 className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold text-[#151E1C] tracking-tight">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: row.glazeLight }}
                      />
                      <span>{row.domain}</span>
                    </h3>
                    <a
                      href={row.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#4F5C57] hover:text-[#B83B28] underline underline-offset-4 transition-colors"
                    >
                      {row.projectName}
                    </a>
                  </div>

                  <div
                    role="group"
                    aria-label={`${row.domain} tools`}
                    className="flex flex-wrap gap-2"
                  >
                    {row.tools.map((tool) => {
                      const isActive = selectedSkill === tool;
                      return (
                        <button
                          key={tool}
                          type="button"
                          onClick={() => setSelectedSkill(tool)}
                          aria-pressed={isActive}
                          style={
                            isActive
                              ? {
                                  backgroundColor: row.glazeLight,
                                  borderColor: row.glazeLight,
                                }
                              : undefined
                          }
                          className={`min-h-[44px] px-3.5 text-xs font-mono font-medium rounded-[2px] border transition-colors cursor-pointer ${
                            isActive
                              ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                              : 'bg-[#DCE1DC] text-[#2B3632] border-[#8E9B95] hover:border-[#151E1C] hover:bg-[#F5F7F4] hover:text-[#151E1C]'
                          }`}
                        >
                          {tool}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mobile & Tablet Inline Proof Readout (visible immediately below tapped tool) */}
                  {ownsSelected && (
                    <div
                      aria-live="polite"
                      className="lg:hidden mt-4 bg-[#151E1C] text-[#F2F5F2] border border-[#2C3B37] p-4 rounded-[2px] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F2F5F2]">
                          {selectedSkill}
                        </span>
                        <span
                          className="text-[11px] font-mono uppercase tracking-wider font-semibold"
                          style={{ color: row.glazeDarkText }}
                        >
                          {row.projectName}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#DCE3DF] leading-relaxed">
                        {activeDescription}
                      </p>
                      <a
                        href={row.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-2 px-3.5 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Inspect repository</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
});

export default SkillsSection;
