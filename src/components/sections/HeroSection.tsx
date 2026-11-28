"use client";
import React, { memo, useCallback, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLenis } from 'lenis/react';
import HeroThreeBackground from '@/components/3d/HeroThreeBackground';
import { HalftoneRomanHeroMark } from '@/components/ui/HalftoneRomanMark';
import { resumeData } from '@/data/resumeData';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';
import { EDITORIAL_EASE } from './shared';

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
      {/* Diagonal Basalt Plane & Accent Seam (Desktop) */}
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

      {/* Animated Light-Mode Three.js Diagonal Waveform */}
      <HeroThreeBackground />

      <div className="relative z-10 w-full max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-14 lg:pt-16 flex flex-col justify-between lg:min-h-svh">
        {/* Upper Row: Stamped Engineering Context Left + Upright Split-Lintel III Logo Right */}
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
              Computer Science student at {resumeData.education.university} building practical
              software, from backend services to full-stack web applications.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="hidden sm:flex flex-col items-end"
          >
            <HalftoneRomanHeroMark onClick={() => scrollToSection('projects')} />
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
            className="relative sm:absolute sm:inset-x-0 sm:bottom-[30%] lg:bottom-[32%] z-10 mb-[-18px] sm:mb-0 text-center font-display font-extrabold uppercase text-[#C6432F] tracking-[-0.03em] leading-[0.8] whitespace-nowrap select-none pointer-events-none text-[clamp(4.4rem,18vw,17.5rem)]"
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

          {/* Desktop Bottom-Right Minimal Anchor (Nested cleanly inside the Basalt Wedge) */}
          <div className="hidden lg:flex items-end justify-end absolute inset-x-0 bottom-7 z-30 pointer-events-none">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EDITORIAL_EASE }}
              className="pointer-events-auto flex flex-col items-end gap-3 text-right"
            >
              <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DCE3DF]">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B83B28]" />
                <span>Open to roles</span>
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="min-h-[44px] px-4 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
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
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Compact Action Strip */}
      <div className="relative z-20 lg:hidden w-full bg-[#151E1C] text-[#F2F5F2] border-t border-[#2C3B37] px-5 sm:px-8 py-4">
        <div className="w-full max-w-[1080px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DCE3DF]">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B83B28]" />
            <span>Open to roles</span>
          </p>
          <div className="flex items-center gap-2.5 flex-1 sm:flex-initial justify-end">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="min-h-[44px] px-4 whitespace-nowrap shrink-0 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              View Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="min-h-[44px] px-4 whitespace-nowrap shrink-0 border border-[#697B75] text-[#F2F5F2] hover:border-[#F5F7F4] text-xs font-semibold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;
