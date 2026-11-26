"use client";
import React, { memo, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  GITHUB_SYNC_META,
  type CatalogProject,
  type ProjectCategory,
} from '@/data/projectsCatalog';
import { ProjectShowcase3D } from '@/components/3d/ProjectShowcase3D';
import { containerVariants, cardVariants, headingVariants, immediateCardVariants } from './shared';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from '@/components/ui/StudioIcons';

type FilterOption = 'all' | ProjectCategory;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Systems & Backend' },
  { id: 'web', label: 'Web & GIS' },
  { id: 'tools', label: 'Tools & Desktop' },
];

const DOMAIN_GLAZE: Record<
  ProjectCategory,
  { text: string; activeBg: string; dot: string; label: string }
> = {
  web: {
    text: 'text-[#1C5949]',
    activeBg: 'bg-[#1C5949] text-white border-[#1C5949]',
    dot: '#1C5949',
    label: 'Web & GIS',
  },
  systems: {
    text: 'text-[#24496E]',
    activeBg: 'bg-[#24496E] text-white border-[#24496E]',
    dot: '#24496E',
    label: 'Systems & Backend',
  },
  tools: {
    text: 'text-[#8F5710]',
    activeBg: 'bg-[#8F5710] text-white border-[#8F5710]',
    dot: '#8F5710',
    label: 'Tools & Desktop',
  },
};

const PROJECT_POSES: Record<string, [number, number, number]> = {
  geocradle: [0.08, -0.22, 0.02],
  tether: [0.12, -0.16, -0.025],
  'campus-nav': [0.07, 0.2, 0.018],
  'multitask-contextswitch': [0.13, -0.26, -0.018],
  nooble: [0.09, -0.18, 0.02],
  runodeck: [0.1, 0.22, -0.02],
};

function getDiagonalLayout(idx: number, total: number): { layoutClass: string; isWide: boolean } {
  if (total === 4) {
    if (idx === 0) return { layoutClass: 'lg:col-span-12', isWide: true };
    if (idx === 1) return { layoutClass: 'lg:col-span-7', isWide: false };
    if (idx === 2) return { layoutClass: 'lg:col-span-5 lg:mt-16', isWide: false };
    return { layoutClass: 'lg:col-span-8 lg:col-start-5', isWide: true };
  }
  if (total === 1) {
    return { layoutClass: 'lg:col-span-12', isWide: true };
  }
  return { layoutClass: 'lg:col-span-6', isWide: false };
}

interface FeaturedCardProps {
  project: CatalogProject;
  isLead: boolean;
  isWide: boolean;
  layoutClass: string;
  isExpanded: boolean;
  onToggleExpand: (id: string) => void;
}

const FeaturedProjectCard = memo(function FeaturedProjectCard({
  project,
  isLead,
  isWide,
  layoutClass,
  isExpanded,
  onToggleExpand,
}: FeaturedCardProps) {
  const hasDetails = project.highlights.length > 0 || Boolean(project.limitations?.length);
  const hasIcon = Boolean(project.iconPath);
  const glaze = DOMAIN_GLAZE[project.category];

  return (
    <motion.article
      variants={immediateCardVariants}
      initial="hidden"
      animate="visible"
      className={`ceramic-glazed rounded-[2px] overflow-hidden ${layoutClass} ${
        isWide ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col justify-between'
      }`}
    >
      {/* Glazed Ceramic Rounded-Square Project Logo Tile */}
      {hasIcon && project.iconPath && (
        <div
          className={
            isWide
              ? 'md:col-span-5 border-b md:border-b-0 md:border-r border-[#B8C2BC]'
              : 'w-full border-b border-[#B8C2BC]'
          }
        >
          <ProjectShowcase3D
            iconSrc={project.iconPath}
            title={project.title}
            variant={isWide ? 'lead' : 'card'}
            shellColor={project.shellColor}
            restPose={PROJECT_POSES[project.id]}
          />
        </div>
      )}

      <div
        className={`${
          isWide
            ? hasIcon
              ? 'md:col-span-7 p-6 sm:p-8 lg:p-10'
              : 'md:col-span-12 p-6 sm:p-8 lg:p-10'
            : 'p-6 sm:p-7 flex-1'
        } flex flex-col justify-between gap-6`}
      >
        <div className="space-y-4">
          {/* Card Top Row: Domain Glaze Swatch, Lead Pill & Last Updated */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                style={{ backgroundColor: glaze.dot }}
                className="w-5 h-1.5 rounded-[1px] shrink-0"
              />
              <span className={`${glaze.text} uppercase tracking-wider font-semibold`}>
                {glaze.label}
              </span>
              {isLead && (
                <span className="px-2 py-0.5 bg-[#151E1C] text-[#F2F5F2] text-[10px] uppercase tracking-wider rounded-[2px]">
                  Lead Build
                </span>
              )}
            </div>
            {project.pushedLabel && (
              <span className="text-[#4F5C57]">Updated {project.pushedLabel}</span>
            )}
          </div>

          {/* Title & Role */}
          <div className="space-y-1">
            <h3
              className={`font-display font-extrabold uppercase tracking-tight text-[#151E1C] leading-[0.94] ${
                isWide ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[#4F5C57]">{project.role}</p>
          </div>

          {/* Problem Solved */}
          <p className="text-sm sm:text-[15px] text-[#2B3632] leading-relaxed">
            {project.problemSolved}
          </p>

          {/* Tech Stack Badges (Unglazed Stoneware) */}
          <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`${project.title} technologies`}>
            {project.tech.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1 bg-[#D5DBD5]/80 text-[#151E1C] border border-[#B8C2BC] text-[11px] font-mono rounded-[2px]"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Expandable Verified Details */}
          {hasDetails && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onToggleExpand(project.id)}
                aria-expanded={isExpanded}
                aria-controls={`details-${project.id}`}
                className="min-h-[44px] inline-flex items-center gap-1.5 pr-2 text-xs font-semibold text-[#36423E] hover:text-[#151E1C] transition-colors cursor-pointer"
              >
                <span>{isExpanded ? 'Hide verified notes' : 'Read verified notes'}</span>
                {isExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {isExpanded && (
                <div
                  id={`details-${project.id}`}
                  className="mt-2 pt-3 border-t border-[#D5DBD5] space-y-2.5 text-xs text-[#36423E] leading-relaxed"
                >
                  {project.highlights.length > 0 && (
                    <ul className="space-y-1.5 list-disc pl-4">
                      {project.highlights.map((claim) => (
                        <li key={claim}>{claim}</li>
                      ))}
                    </ul>
                  )}
                  {project.limitations && project.limitations.length > 0 && (
                    <p className="text-[11px] font-mono text-[#4F5C57] pt-1">
                      Note: {project.limitations.join(' ')}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Links */}
        <div className="pt-4 border-t border-[#D5DBD5] flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold uppercase tracking-wider text-[#151E1C] hover:text-[#B83B28] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View Source</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-btn-accent inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-semibold uppercase tracking-wider rounded-[2px]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
});

export const ProjectsSection = memo(function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const visibleFeatured = useMemo(() => {
    if (activeFilter === 'all') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const visibleAdditional = useMemo(() => {
    if (activeFilter === 'all') return ADDITIONAL_PROJECTS;
    return ADDITIONAL_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 w-full border-b border-[#B8C2BC] bg-[#E6EAE6]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12"
      >
        {/* Header + Semantic Glaze Domain Filters */}
        <motion.div
          variants={headingVariants}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#B8C2BC] pb-6"
        >
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#B83B28] font-semibold">
              Selected Work
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#151E1C]">
              Featured Projects
            </h2>
            <p className="text-xs font-mono text-[#4F5C57]">
              Adaptive catalog synced from{' '}
              <a
                href={`https://github.com/${GITHUB_SYNC_META.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#151E1C]"
              >
                github.com/{GITHUB_SYNC_META.username}
              </a>{' '}
              · Last synced {GITHUB_SYNC_META.syncedDateLabel}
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
        </motion.div>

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

        {/* Diagonal Stepped Project Cascade */}
        {visibleFeatured.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {visibleFeatured.map((project, idx) => {
              const { layoutClass, isWide } = getDiagonalLayout(idx, visibleFeatured.length);
              return (
                <FeaturedProjectCard
                  key={project.id}
                  project={project}
                  isLead={idx === 0}
                  isWide={isWide}
                  layoutClass={layoutClass}
                  isExpanded={expandedId === project.id}
                  onToggleExpand={toggleExpand}
                />
              );
            })}
          </div>
        ) : (
          <div className="ceramic-glazed p-8 rounded-[2px] text-center space-y-3">
            <p className="text-sm text-[#36423E]">
              No flagship projects matched this category yet. Check the recent repositories below or
              reset the filter.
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

        {/* Unglazed-to-Glazed Additional Repos Index */}
        {visibleAdditional.length > 0 && (
          <motion.div variants={cardVariants} className="space-y-4 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#151E1C]">
                More Work &amp; Recent Repositories
              </h3>
              <span className="text-xs font-mono text-[#4F5C57]">
                Refreshed weekly from GitHub
              </span>
            </div>

            <div className="bg-[#D5DBD5]/65 border border-[#B8C2BC] rounded-[2px] divide-y divide-[#B8C2BC]">
              {visibleAdditional.map((item) => {
                const itemGlaze = DOMAIN_GLAZE[item.category];
                return (
                  <div
                    key={item.id}
                    className="p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F5F7F4] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 flex-1">
                      {item.iconPath && (
                        <div className="rounded-[2px] overflow-hidden border border-[#B8C2BC] shrink-0">
                          <ProjectShowcase3D
                            iconSrc={item.iconPath}
                            title={item.title}
                            variant="compact"
                            shellColor={item.shellColor}
                            restPose={PROJECT_POSES[item.id]}
                          />
                        </div>
                      )}

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: itemGlaze.dot }}
                            className="w-2 h-2 rounded-full shrink-0"
                          />
                          <h4 className="text-sm sm:text-base font-bold text-[#151E1C]">
                            {item.title}
                          </h4>
                          {item.tech[0] && (
                            <span className="px-2 py-0.5 bg-[#E6EAE6] border border-[#B8C2BC] text-[#36423E] text-[11px] font-mono rounded-[2px]">
                              {item.tech[0]}
                            </span>
                          )}
                          {item.pushedLabel && (
                            <span className="text-[11px] font-mono text-[#4F5C57]">
                              {item.pushedLabel}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#36423E] leading-relaxed max-w-3xl">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[44px] px-3 text-xs font-semibold text-[#B83B28] hover:underline underline-offset-4"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] px-3.5 border border-[#687570] bg-[#F5F7F4] hover:border-[#151E1C] hover:bg-[#151E1C] hover:text-[#F2F5F2] text-xs font-mono font-medium text-[#151E1C] rounded-[2px] transition-colors"
                      >
                        <span>{item.sourceLabel === 'Google Colab Prototype' ? 'Colab' : 'Repo'}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
});

export default ProjectsSection;
