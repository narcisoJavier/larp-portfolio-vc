"use client";
import React, { memo, useCallback, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLenis } from 'lenis/react';
import HeroThreeBackground from '@/components/3d/HeroThreeBackground';
import { FEATURED_PROJECTS } from '@/data/projectsCatalog';
import { resumeData } from '@/data/resumeData';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';
import { EDITORIAL_EASE } from './shared';
import { ArrowUpRight } from 'lucide-react';

/** Halftone-dotted Roman numeral III motif stamped upper-right */
function HalftoneRomanThree() {
  return (
    <svg
      viewBox="0 0 180 112"
      className="w-28 sm:w-36 lg:w-44 h-auto select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="hero-halftone-dots"
          x="0"
          y="0"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2.5" cy="2.5" r="1.45" fill="#151E1C" fillOpacity="0.56" />
        </pattern>
      </defs>
      <g fill="url(#hero-halftone-dots)">
        <rect x="8" y="8" width="164" height="14" />
        <rect x="26" y="22" width="24" height="68" />
        <rect x="78" y="22" width="24" height="68" />
        <rect x="130" y="22" width="24" height="68" />
        <rect x="8" y="90" width="164" height="14" />
      </g>
    </svg>
  );
}

export const HeroSection = memo(function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const reduceMotion = useStableReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 72]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 22]);

  const leadProject = FEATURED_PROJECTS[0];
  const leadBrief =
    leadProject?.id === 'geocradle'
      ? 'Interactive web map of 13 Cordillera watersheds using Leaflet, GeoJSON, and PMTiles.'
      : leadProject?.description || '';

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        const offset = typeof window !== 'undefined' && window.innerWidth < 1024 ? -68 : -20;
        if (lenis) {
          lenis.scrollTo(el, { offset, duration: 1.0 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [lenis],
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full border-b border-[#B8C2BC] bg-gradient-to-br from-[#EFF2EE] via-[#E5EAE5] to-[#D4DCD6] overflow-x-clip"
    >
      {/* Strong Diagonal 5:35 PM Wet-Basalt Fault Plane & Celadon Ridge Seam (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none z-0 bg-[#151E1C]"
        style={{ clipPath: 'polygon(100% 38%, 100% 100%, 38% 100%)' }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-[1]"
      >
        <line
          x1="38"
          y1="100"
          x2="100"
          y2="38"
          stroke="#5EC2A6"
          strokeOpacity="0.48"
          strokeWidth="0.22"
        />
      </svg>

      {/* Animated Light-Mode Three.js Cordillera Diagonal Waveform */}
      <HeroThreeBackground />

      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 lg:pt-12 flex flex-col justify-between lg:min-h-svh">
        {/* Upper Row: Stamped Engineering Context Left + Halftone III Right */}
        <div className="relative z-20 flex items-start justify-between gap-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
            className="max-w-[340px] sm:max-w-[390px] space-y-2.5"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4F5C57] font-semibold">
              <span className="text-[#B83B28]">III JAVIER</span> · ASPIRING SWE · BAGUIO CITY, PH
            </p>
            <p className="text-sm sm:text-[15px] font-semibold leading-[1.45] text-[#151E1C]">
              Android SSH clients, concurrent Go routing services, and Cordillera web GIS built at{' '}
              {resumeData.education.university}.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="hidden sm:flex flex-col items-end"
          >
            <HalftoneRomanThree />
          </motion.div>
        </div>

        {/* Center Poster Stage: Single Giant Iron-Oxide Word BEHIND Foreground Cutout */}
        <div className="relative flex-1 flex flex-col justify-end items-center mt-6 sm:mt-4 lg:mt-0 sm:min-h-[480px] lg:min-h-[560px]">
          <motion.h1
            style={{ y: titleY }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
            aria-label="Narciso III Javier"
            className="relative sm:absolute sm:inset-x-0 sm:bottom-[30%] lg:bottom-[32%] z-10 mb-[-18px] sm:mb-0 text-center font-display font-extrabold uppercase text-[#C6432F] tracking-[-0.03em] leading-[0.8] whitespace-nowrap select-none pointer-events-none text-[clamp(4.4rem,20.5vw,20rem)]"
          >
            NARCISO
          </motion.h1>

          {/* Foreground Portrait Cutout (LCP Candidate) */}
          <motion.div
            style={{ y: portraitY }}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.06, ease: EDITORIAL_EASE }}
            className="relative z-20 flex justify-center items-end w-full pointer-events-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait-cutout.png"
              alt="Narciso III Javier smiling in a dark brown zip jacket"
              width={478}
              height={550}
              fetchPriority="high"
              decoding="async"
              className="w-[250px] sm:w-[330px] md:w-[375px] lg:w-[415px] xl:w-[450px] h-auto block select-none drop-shadow-[0_18px_32px_rgba(21,30,28,0.22)]"
            />
          </motion.div>

          {/* Desktop Bottom Anchors Across the Mist-to-Basalt Diagonal */}
          <div className="hidden lg:flex items-end justify-between absolute inset-x-0 bottom-7 z-30 pointer-events-none">
            {/* Bottom-Left (Light Porcelain): Glazed Lead Build Tile */}
            {leadProject && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
                className="pointer-events-auto w-[295px] ceramic-glazed p-4 rounded-[2px] space-y-2.5"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="inline-flex items-center gap-2 text-[#1C5949] font-semibold uppercase tracking-wider">
                    <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#1C5949]" />
                    <span>Lead Build</span>
                  </span>
                  {leadProject.pushedLabel && (
                    <span className="text-[#4F5C57]">{leadProject.pushedLabel}</span>
                  )}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#151E1C] leading-none">
                    {leadProject.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#36423E] leading-relaxed">{leadBrief}</p>
                </div>
                <div className="pt-1 flex items-center justify-between border-t border-[#D5DBD5]">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#151E1C] hover:text-[#B83B28] transition-colors cursor-pointer"
                  >
                    Inspect work
                  </button>
                  <a
                    href={leadProject.liveUrl || leadProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 text-xs font-mono text-[#36423E] hover:text-[#151E1C] transition-colors"
                  >
                    <span>{leadProject.liveUrl ? 'Live Demo' : 'GitHub'}</span>
                    {leadProject.liveUrl && (
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </a>
                </div>
              </motion.div>
            )}

            {/* Bottom-Right (Nested inside the Wet-Basalt Wedge) */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EDITORIAL_EASE }}
              className="pointer-events-auto w-[335px] bg-[#151E1C]/92 backdrop-blur-[2px] text-[#F2F5F2] border border-[#2C3B37] p-5 rounded-[2px] space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="px-2 py-0.5 bg-[#B83B28] text-white font-semibold uppercase tracking-wider rounded-[2px]">
                  Open to Roles
                </span>
                <span className="text-[#BCC6C1]">SLU BSCS · {resumeData.education.gpa} GPA</span>
              </div>

              <p className="text-sm text-[#DCE3DF] leading-snug">
                Computer Science student shipping backend services, full-stack web apps, and
                developer tooling.
              </p>

              <div className="flex items-center gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="flex-1 min-h-[44px] px-3.5 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
                >
                  View Work
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="min-h-[44px] px-3.5 border border-[#697B75] text-[#F2F5F2] hover:border-[#F5F7F4] text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Action Modules Below Poster Baseline */}
      <div className="relative z-20 lg:hidden w-full max-w-[1380px] mx-auto px-5 sm:px-8 py-6 bg-[#D5DBD5] border-t border-[#B8C2BC] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#151E1C] text-[#F2F5F2] border border-[#2C3B37] p-5 rounded-[2px] space-y-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="px-2 py-0.5 bg-[#B83B28] text-white font-semibold uppercase tracking-wider rounded-[2px]">
              Open to Roles
            </span>
            <span className="text-[#BCC6C1]">SLU BSCS · {resumeData.education.gpa} GPA</span>
          </div>
          <p className="text-sm text-[#DCE3DF] leading-snug">
            Computer Science student shipping backend services, full-stack web apps, and developer
            tooling.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="flex-1 min-h-[44px] px-4 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              View Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="min-h-[44px] px-4 border border-[#697B75] text-[#F2F5F2] hover:border-[#F5F7F4] text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>

        {leadProject && (
          <div className="ceramic-glazed p-5 rounded-[2px] flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="inline-flex items-center gap-2 text-[#1C5949] font-semibold uppercase tracking-wider">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#1C5949]" />
                  <span>Lead Build</span>
                </span>
                {leadProject.pushedLabel && (
                  <span className="text-[#4F5C57]">{leadProject.pushedLabel}</span>
                )}
              </div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#151E1C]">
                {leadProject.title}
              </h2>
              <p className="text-xs text-[#36423E] leading-relaxed">{leadBrief}</p>
            </div>
            <div className="pt-2 flex items-center justify-between border-t border-[#D5DBD5]">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#151E1C] hover:text-[#B83B28] cursor-pointer"
              >
                Inspect work
              </button>
              <a
                href={leadProject.liveUrl || leadProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1 text-xs font-mono text-[#36423E] hover:text-[#151E1C]"
              >
                <span>{leadProject.liveUrl ? 'Live Demo' : 'GitHub'}</span>
                {leadProject.liveUrl && (
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

export default HeroSection;
