"use client";
import React, { memo, useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  GITHUB_SYNC_META,
  type CatalogProject,
  type ProjectCategory,
} from '@/data/projectsCatalog';
import { ProjectShowcase3D } from '@/components/3d/ProjectShowcase3D';
import { ProjectKineticSchematic } from '@/components/sections/ProjectKineticSchematic';
import { MoreWorkShelf } from '@/components/sections/MoreWorkShelf';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';
import { sectionRevealVariants } from './shared';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/StudioIcons';

type FilterOption = 'all' | ProjectCategory;

const DRIVE_PHASE_END = 0.86;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Systems & Backend' },
  { id: 'web', label: 'Web & GIS' },
  { id: 'tools', label: 'Tools & Desktop' },
];

const DOMAIN_GLAZE: Record<ProjectCategory, { activeBg: string; label: string }> = {
  web: {
    activeBg: 'bg-[#1C5949] text-white border-[#1C5949]',
    label: 'Web & GIS',
  },
  systems: {
    activeBg: 'bg-[#24496E] text-white border-[#24496E]',
    label: 'Systems & Backend',
  },
  tools: {
    activeBg: 'bg-[#8F5710] text-white border-[#8F5710]',
    label: 'Tools & Desktop',
  },
};

const PROJECT_POSES: Record<string, [number, number, number]> = {
  geocradle: [0.08, -0.22, 0.02],
  tether: [0.12, -0.16, -0.025],
  'campus-nav': [0.07, 0.2, 0.018],
  'multitask-contextswitch': [0.13, -0.26, -0.018],
};

const FEATURED_ICON_SRCS = FEATURED_PROJECTS.map((p) => p.iconPath).filter((src): src is string =>
  Boolean(src),
);

interface ChamberStyle {
  shellStyle: React.CSSProperties;
  borderClass: string;
  fxClass: string;
  lightBackdrop: boolean;
}

const CHAMBER_THEME: Record<string, ChamberStyle> = {
  geocradle: {
    shellStyle: {
      background: 'radial-gradient(circle at 50% 48%, #0E6E47 0%, #07442B 58%, #042618 100%)',
      borderColor: '#167A50',
    },
    borderClass: 'border border-[#5EC2A6]/20',
    fxClass: 'nas-fx-ripple',
    lightBackdrop: false,
  },
  tether: {
    shellStyle: {
      background:
        'repeating-linear-gradient(180deg, rgba(148,197,255,0.024) 0px, rgba(148,197,255,0.024) 1px, transparent 1px, transparent 4px), linear-gradient(180deg, #090B0F 0%, #10151F 100%)',
      borderColor: '#29384D',
    },
    borderClass: 'border border-dashed border-[#94C5FF]/30',
    fxClass: 'nas-fx-scan',
    lightBackdrop: false,
  },
  'campus-nav': {
    shellStyle: {
      background: 'radial-gradient(circle at 50% 50%, #FBF7ED 0%, #F2E9D5 64%, #E4D7BC 100%)',
      borderColor: '#B7A484',
    },
    borderClass:
      'border border-[#A8381B]/30 shadow-[inset_0_0_0_4px_transparent,inset_0_0_0_5px_rgba(21,30,28,0.08)]',
    fxClass: 'nas-fx-compass',
    lightBackdrop: true,
  },
  'multitask-contextswitch': {
    shellStyle: {
      background: 'radial-gradient(circle at 54% 46%, #232836 0%, #14171D 62%, #0D0F14 100%)',
      borderColor: '#363C4A',
    },
    borderClass: 'border border-white/10',
    fxClass: 'nas-fx-shutter',
    lightBackdrop: false,
  },
};

function getChamberTheme(id: string): ChamberStyle {
  return CHAMBER_THEME[id] || CHAMBER_THEME.tether;
}

export const ProjectsSection = memo(function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedId, setSelectedId] = useState<string>(
    FEATURED_PROJECTS[0]?.id ?? 'geocradle',
  );
  const [viewMode, setViewMode] = useState<'3d' | 'ui'>('3d');
  const [openSpecs, setOpenSpecs] = useState<Record<string, boolean>>({});

  const reduceMotion = useStableReducedMotion();
  const lenis = useLenis();

  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stickyInnerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollLockUntilRef = useRef<number>(0);
  const lastScrollSwitchRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    for (const p of FEATURED_PROJECTS) {
      if (p.screenshotPath) {
        const preload = new window.Image();
        preload.src = p.screenshotPath;
      }
    }
  }, []);

  const visibleFeatured = useMemo(() => {
    if (activeFilter === 'all') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const visibleAdditional = useMemo(() => {
    if (activeFilter === 'all') return ADDITIONAL_PROJECTS;
    return ADDITIONAL_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const activeIdx = Math.max(
    0,
    visibleFeatured.findIndex((p) => p.id === selectedId),
  );
  const activeIdxRef = useRef<number>(activeIdx);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  const currentProject = visibleFeatured[activeIdx] || visibleFeatured[0] || null;
  const effectiveViewMode =
    viewMode === 'ui' && currentProject?.screenshotPath ? 'ui' : '3d';

  const scrollToDriveInRunway = useCallback(
    (id: string, list: CatalogProject[]) => {
      if (typeof window === 'undefined') return;
      const idx = Math.max(
        0,
        list.findIndex((p) => p.id === id),
      );

      if (window.innerWidth < 1024 || list.length <= 1) {
        const el = document.getElementById('projects-nas-housing');
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -72, duration: 0.8 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
        return;
      }

      const runway = runwayRef.current;
      const sticky = stickyRef.current;
      if (!runway || !sticky) return;

      const stickyTop = 0;
      const travel = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
      const targetU = (idx + 0.45) / list.length;
      const targetT = targetU * DRIVE_PHASE_END;
      const targetY = Math.max(
        0,
        window.scrollY + (runway.getBoundingClientRect().top - stickyTop) + targetT * travel,
      );

      scrollLockUntilRef.current = Date.now() + 950;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.12, targetU).toFixed(4)})`;
      }
      if (stickyInnerRef.current) {
        stickyInnerRef.current.style.transform = '';
        stickyInnerRef.current.style.opacity = '';
      }

      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.85 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [lenis],
  );

  // Lockstep Lenis scroll-driven bay switching + smooth release glide into the next section
  const syncFromScroll = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 1024 || visibleFeatured.length <= 1) return;

    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky) return;

    const rect = runway.getBoundingClientRect();
    const stickyTop = 0;

    if (rect.top > window.innerHeight * 0.65) {
      if (stickyInnerRef.current) {
        stickyInnerRef.current.style.transform = '';
        stickyInnerRef.current.style.opacity = '';
      }
      return;
    }

    const travel = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
    const t = Math.max(0, Math.min(1, (stickyTop - rect.top) / travel));
    const u = Math.max(0, Math.min(1, t / DRIVE_PHASE_END));

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.12, u).toFixed(4)})`;
    }

    if (stickyInnerRef.current) {
      if (!reduceMotion && t > DRIVE_PHASE_END) {
        const exitP = Math.min(1, (t - DRIVE_PHASE_END) / (1 - DRIVE_PHASE_END));
        const eased = exitP * exitP;
        stickyInnerRef.current.style.transform = `translate3d(0, ${(-18 * eased).toFixed(2)}px, 0) scale(${(1 - 0.018 * eased).toFixed(4)})`;
        stickyInnerRef.current.style.opacity = `${(1 - 0.16 * eased).toFixed(4)}`;
      } else {
        stickyInnerRef.current.style.transform = '';
        stickyInnerRef.current.style.opacity = '';
      }
    }

    if (Date.now() <= scrollLockUntilRef.current) return;

    const n = visibleFeatured.length;
    const cur = activeIdxRef.current;
    const rawIdx = Math.min(n - 1, Math.floor(u * n * 0.9999));
    if (rawIdx === cur) return;

    const HYSTERESIS = 0.025;
    if (rawIdx === cur + 1 && u < (cur + 1) / n + HYSTERESIS) return;
    if (rawIdx === cur - 1 && u > cur / n - HYSTERESIS) return;

    const now = Date.now();
    if (now - lastScrollSwitchRef.current < 160) return;

    const nextProj = visibleFeatured[rawIdx];
    if (nextProj) {
      lastScrollSwitchRef.current = now;
      activeIdxRef.current = rawIdx;
      setSelectedId(nextProj.id);
    }
  }, [visibleFeatured, reduceMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    syncFromScroll();

    if (lenis) {
      const unsubscribe = lenis.on('scroll', syncFromScroll);
      window.addEventListener('resize', syncFromScroll, { passive: true });
      return () => {
        unsubscribe();
        window.removeEventListener('resize', syncFromScroll);
      };
    }

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        syncFromScroll();
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [lenis, syncFromScroll]);

  const handleBayClick = useCallback(
    (id: string) => {
      const idx = visibleFeatured.findIndex((p) => p.id === id);
      if (idx >= 0) {
        activeIdxRef.current = idx;
      }
      setSelectedId(id);
      scrollToDriveInRunway(id, visibleFeatured);
    },
    [scrollToDriveInRunway, visibleFeatured],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (visibleFeatured.length <= 1) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = (activeIdx + 1) % visibleFeatured.length;
        const next = visibleFeatured[nextIdx];
        if (next) handleBayClick(next.id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = (activeIdx - 1 + visibleFeatured.length) % visibleFeatured.length;
        const prev = visibleFeatured[prevIdx];
        if (prev) handleBayClick(prev.id);
      }
    },
    [activeIdx, visibleFeatured, handleBayClick],
  );

  const toggleSpec = useCallback((id: string) => {
    setOpenSpecs((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const renderClosedBay = (project: CatalogProject) => (
    <div
      key={project.id}
      data-nas-bay={project.id}
      className="relative rounded-[2px] border border-[#2C3935] bg-[#17211E] hover:bg-[#1E2A27] lg:w-[74px] lg:shrink-0 overflow-hidden flex transition-colors"
    >
      <button
        type="button"
        role="tab"
        aria-selected={false}
        onClick={() => handleBayClick(project.id)}
        aria-label={`Select ${project.title}`}
        className="w-full h-full px-4 py-3 lg:py-5 lg:px-2.5 flex flex-row lg:flex-col items-center justify-between gap-3 text-[#DCE3DF] cursor-pointer"
      >
        <div
          aria-hidden="true"
          className="w-5 h-2.5 lg:w-8 lg:h-3.5 rounded-[1px] nas-vent-strip shrink-0"
        />
        <span className="nas-bay-vertical-title font-display font-bold uppercase tracking-wider text-base lg:text-[22px] whitespace-nowrap min-w-0 flex-1 lg:flex-initial text-left lg:text-center truncate">
          {project.title}
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:block w-8 lg:w-9 h-2 rounded-[1px] bg-[#0C1110] border border-[#2C3935] shrink-0"
        />
      </button>
    </div>
  );

  const hasStickyRunway = visibleFeatured.length > 1;
  const runwayDesktopMinHeight = hasStickyRunway
    ? `calc(100svh + ${(visibleFeatured.length - 1) * 580 + 260}px)`
    : undefined;

  useEffect(() => {
    if (!hasStickyRunway && stickyInnerRef.current) {
      stickyInnerRef.current.style.transform = '';
      stickyInnerRef.current.style.opacity = '';
    }
  }, [hasStickyRunway]);

  const activeTheme = currentProject ? getChamberTheme(currentProject.id) : null;
  const specOpen = currentProject ? Boolean(openSpecs[currentProject.id]) : false;
  const showLive = effectiveViewMode === 'ui' && Boolean(currentProject?.screenshotPath);

  return (
    <section
      id="projects"
      className="scroll-mt-20 w-full border-b border-[#B8C2BC] bg-[#E6EAE6] overflow-x-clip"
    >
      <div className="w-full max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:pt-0 lg:pb-20">
        <div
          ref={runwayRef}
          style={
            runwayDesktopMinHeight
              ? ({ '--nas-runway': runwayDesktopMinHeight } as React.CSSProperties)
              : undefined
          }
          className={
            hasStickyRunway
              ? 'relative lg:h-[var(--nas-runway)] overflow-x-clip'
              : 'relative lg:pt-16'
          }
        >
          <div
            ref={stickyRef}
            className={
              hasStickyRunway
                ? 'lg:sticky lg:top-0 lg:min-h-svh lg:flex lg:flex-col lg:justify-center lg:py-6'
                : ''
            }
          >
            <div ref={stickyInnerRef} className="space-y-5 will-change-transform">
            {/* Header + Semantic Glaze Domain Filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#B8C2BC] pb-4">
              <div className="space-y-1.5">
                <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#151E1C]">
                  Featured Projects
                </h2>
                <p className="text-xs font-mono text-[#4F5C57]">
                  Synced from{' '}
                  <a
                    href={`https://github.com/${GITHUB_SYNC_META.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-[#151E1C]"
                  >
                    github.com/{GITHUB_SYNC_META.username}
                  </a>{' '}
                  · Updated {GITHUB_SYNC_META.syncedDateLabel}
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter projects by domain"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTERS.map((filter) => {
                  const selected = activeFilter === filter.id;
                  const activeClass =
                    filter.id === 'all'
                      ? 'bg-[#151E1C] text-[#F2F5F2] border-[#151E1C]'
                      : DOMAIN_GLAZE[filter.id].activeBg;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      aria-pressed={selected}
                      className={`min-h-[44px] px-4 text-xs font-semibold tracking-wide rounded-[2px] border transition-colors cursor-pointer ${
                        selected
                          ? activeClass
                          : 'bg-[#D5DBD5] text-[#2B3632] border-[#7E8C86] hover:bg-[#F5F7F4] hover:border-[#151E1C] hover:text-[#151E1C]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter Status & Quick Reset Strip */}
            {activeFilter !== 'all' && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-[#D5DBD5] border border-[#B8C2BC] rounded-[2px] text-xs font-mono text-[#151E1C]"
              >
                <span>
                  Showing {visibleFeatured.length} featured · {visibleAdditional.length} additional in{' '}
                  <strong>{DOMAIN_GLAZE[activeFilter].label}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="min-h-[44px] px-3 text-xs font-mono font-semibold text-[#151E1C] hover:text-[#B83B28] underline underline-offset-4 cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}

            {/* Persistent Single-Canvas Scroll-Driven 4-Bay NAS Monolith */}
            {currentProject && activeTheme ? (
              <div
                id="projects-nas-housing"
                role="tablist"
                aria-label="Featured project drive bays"
                onKeyDown={handleKeyDown}
                className="bg-[#141C1A] border border-[#2C3935] rounded-[2px] p-2.5 shadow-[0_24px_48px_-16px_rgba(21,30,28,0.28)]"
              >
                <div className="flex flex-col lg:flex-row gap-1.5 lg:min-h-[min(680px,70svh)]">
                  {/* Collapsed Bays Left / Above Active Drive */}
                  {visibleFeatured.slice(0, activeIdx).map(renderClosedBay)}

                  {/* Persistent Active Drive Chamber (never unmounts R3F canvas across drive switches) */}
                  <div
                    data-nas-bay={currentProject.id}
                    role="tabpanel"
                    aria-label={currentProject.title}
                    className="relative rounded-[2px] border border-[#151E1C] lg:flex-1 min-w-0 overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
                  >
                    {/* Left: Edge-to-Edge Logo-Adaptive Stage World */}
                    <div
                      style={activeTheme.shellStyle}
                      className="relative flex items-center justify-center overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-[#2C3935] transition-[border-color] duration-300"
                    >
                      {/* Subtle Perimeter Framing */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-3.5 rounded-[2px] z-[1] ${activeTheme.borderClass}`}
                      />

                      {/* Concentric Hydro Ripples exclusively for geoCradle */}
                      {currentProject.id === 'geocradle' && !showLive && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 flex items-center justify-center z-[1]"
                        >
                          <span className="nas-hydro-ring" />
                          <span className="nas-hydro-ring nas-hydro-ring-delay-1" />
                          <span className="nas-hydro-ring nas-hydro-ring-delay-2" />
                        </div>
                      )}

                      {/* One-shot Composited Per-Drive Entrance FX */}
                      {!reduceMotion && !showLive && (
                        <div
                          key={`fx-${currentProject.id}`}
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 z-[4] overflow-hidden ${activeTheme.fxClass}`}
                        />
                      )}

                      {/* Kinetic Schematic Backdrop */}
                      {!showLive && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 pointer-events-none opacity-85 flex items-center justify-center z-[2]"
                        >
                          <ProjectKineticSchematic
                            projectId={currentProject.id}
                            tone={activeTheme.lightBackdrop ? 'light' : 'dark'}
                            variant="stage"
                          />
                        </div>
                      )}

                      {/* Center Persistent 3D Glazed Ceramic Emblem or Live UI Preview */}
                      <div className="relative z-[3] w-full h-full flex items-center justify-center">
                        {showLive && currentProject.screenshotPath ? (
                          <div className="w-full p-5 sm:p-8 flex items-center justify-center">
                            <div className="w-full max-w-[490px] rounded-[2px] overflow-hidden border border-white/20 bg-[#0F1715] shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={currentProject.screenshotPath}
                                alt={`${currentProject.title} live interface preview`}
                                width={958}
                                height={800}
                                loading="eager"
                                decoding="sync"
                                className="w-full h-auto block object-cover"
                              />
                            </div>
                          </div>
                        ) : currentProject.iconPath ? (
                          <ProjectShowcase3D
                            iconSrc={currentProject.iconPath}
                            title={currentProject.title}
                            variant="stage"
                            shellColor={currentProject.shellColor}
                            restPose={PROJECT_POSES[currentProject.id]}
                            lightBackdrop={activeTheme.lightBackdrop}
                            preloadIconSrcs={FEATURED_ICON_SRCS}
                          />
                        ) : null}
                      </div>

                      {/* Floating 3D / Live UI pill ONLY when screenshot exists */}
                      {currentProject.screenshotPath && (
                        <div
                          role="group"
                          aria-label={`Inspection mode for ${currentProject.title}`}
                          className="absolute bottom-4 right-4 z-[6] inline-flex border border-white/20 rounded-[2px] bg-[#0A0E0D]/75 backdrop-blur-sm p-0.5 gap-0.5"
                        >
                          <button
                            type="button"
                            onClick={() => setViewMode('3d')}
                            aria-pressed={!showLive}
                            className={`min-h-[38px] px-3 text-[11px] font-mono uppercase tracking-wider rounded-[1px] transition-colors cursor-pointer ${
                              !showLive
                                ? 'bg-[#F5F7F4] text-[#151E1C] font-semibold'
                                : 'text-[#DCE3DF] hover:text-white'
                            }`}
                          >
                            3D
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewMode('ui')}
                            aria-pressed={showLive}
                            className={`min-h-[38px] px-3 text-[11px] font-mono uppercase tracking-wider rounded-[1px] transition-colors cursor-pointer ${
                              showLive
                                ? 'bg-[#F5F7F4] text-[#151E1C] font-semibold'
                                : 'text-[#DCE3DF] hover:text-white'
                            }`}
                          >
                            Live UI
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Right: Radically Clean Spec Plate */}
                    <div className="bg-[#E6EAE6] p-5 sm:p-6 flex items-center justify-center">
                      <article
                        key={currentProject.id}
                        className="w-full ceramic-glazed border-[#151E1C] p-5 sm:p-6 rounded-[2px] space-y-3.5 nas-spec-enter"
                      >
                        <h3 className="font-display font-extrabold uppercase tracking-tight text-[#151E1C] leading-[0.94] text-3xl sm:text-4xl lg:text-[42px]">
                          {currentProject.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-[#36423E] leading-relaxed">
                          {currentProject.problemSolved}
                        </p>

                        {currentProject.highlights.length > 0 && (
                          <div className="space-y-2.5">
                            <button
                              type="button"
                              onClick={() => toggleSpec(currentProject.id)}
                              aria-expanded={specOpen}
                              aria-controls={`nas-spec-${currentProject.id}`}
                              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 bg-[#EDF0EC] hover:bg-[#D5DBD5] border border-[#B8C2BC] hover:border-[#151E1C] rounded-[2px] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#151E1C] transition-colors cursor-pointer"
                            >
                              <span>Architecture</span>
                              <span aria-hidden="true">{specOpen ? '−' : '+'}</span>
                            </button>

                            {specOpen && (
                              <div
                                id={`nas-spec-${currentProject.id}`}
                                className="bg-[#EDF0EC] border border-[#B8C2BC] rounded-[2px] p-4 space-y-2"
                              >
                                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#36423E] list-disc pl-4">
                                  <li>
                                    <strong className="font-semibold text-[#151E1C]">Role:</strong>{' '}
                                    {currentProject.role}
                                  </li>
                                  {currentProject.highlights.map((claim) => (
                                    <li key={claim} className="leading-relaxed">
                                      {claim}
                                    </li>
                                  ))}
                                </ul>
                                {currentProject.limitations && currentProject.limitations.length > 0 && (
                                  <p className="text-[11px] font-mono text-[#4F5C57] pt-2 border-t border-[#D5DBD5]">
                                    {currentProject.limitations.join(' ')}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        <ul
                          className="flex flex-wrap gap-1.5"
                          aria-label={`${currentProject.title} technologies`}
                        >
                          {currentProject.tech.slice(0, 5).map((tag) => (
                            <li
                              key={tag}
                              className="px-2.5 py-1 bg-[#D5DBD5]/85 text-[#151E1C] border border-[#B8C2BC] text-[11px] font-mono rounded-[2px]"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>

                        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                          <a
                            href={currentProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 border border-[#B8C2BC] hover:border-[#151E1C] hover:bg-[#D5DBD5]/60 rounded-[2px] text-xs font-mono font-semibold uppercase tracking-wider text-[#151E1C] transition-colors"
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>View Source</span>
                          </a>

                          {currentProject.liveUrl && (
                            <a
                              href={currentProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-btn-accent inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px]"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    </div>
                  </div>

                  {/* Collapsed Bays Right / Below Active Drive */}
                  {visibleFeatured.slice(activeIdx + 1).map(renderClosedBay)}
                </div>

                {/* Hairline GPU Transform Progress Fill (Zero React state re-renders on scroll) */}
                {visibleFeatured.length > 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block w-full h-[2px] mt-2 bg-[#2C3935] overflow-hidden rounded-[1px]"
                  >
                    <div
                      ref={progressBarRef}
                      className="w-full h-full bg-[#B83B28] origin-left will-change-transform"
                      style={{ transform: 'scaleX(0.12)' }}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="ceramic-glazed p-8 rounded-[2px] text-center space-y-3">
                <p className="text-sm text-[#36423E]">
                  No flagship projects matched this category yet. Check the expansion repositories
                  below or reset the filter.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="editorial-btn-secondary px-4 min-h-[44px] text-xs font-semibold uppercase tracking-wider rounded-[2px] cursor-pointer"
                >
                  Show all projects
                </button>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* Smooth Release Transition Bridge into Secondary Repositories */}
        {visibleAdditional.length > 0 && (
          <div className="pt-8 sm:pt-12 lg:pt-14">
            <div
              aria-hidden="true"
              className="w-full h-px bg-gradient-to-r from-transparent via-[#98A49E] to-transparent mb-10 lg:mb-14"
            />
            <motion.div
              variants={sectionRevealVariants}
              initial={reduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
            >
              <MoreWorkShelf items={visibleAdditional} />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
});

export default ProjectsSection;
