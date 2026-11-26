import githubSnapshot from '@/data/githubProjects.generated.json';
import { getProjectEvidence } from '@/data/projectEvidence';
import { resumeData } from '@/data/resumeData';

export type ProjectCategory = 'systems' | 'web' | 'tools';

export interface CatalogProject {
  id: string;
  title: string;
  role: string;
  category: ProjectCategory;
  problemSolved: string;
  description: string;
  highlights: string[];
  limitations?: string[];
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  pushedAt?: string | null;
  pushedLabel?: string;
  iconPath: string | null;
  screenshotPath: string | null;
  shellColor: string;
  sourceLabel: 'Curated & GitHub-Synced' | 'Synced from GitHub' | 'Google Colab Prototype';
  stars?: number;
}

interface SyncedRepoEntry {
  id: string;
  repoName: string;
  title: string;
  description: string;
  language: string | null;
  topics: string[];
  stars: number;
  pushedAt: string | null;
  createdAt: string | null;
  repoUrl: string;
  homepage: string | null;
  category: string;
  curatedId: string | null;
  iconPath?: string | null;
  screenshotPath: string | null;
  score: number;
}

const SHELL_COLORS: Record<string, string> = {
  geocradle: '#0B6342',
  tether: '#16171C',
  'campus-nav': '#FAF6EC',
  'multitask-contextswitch': '#181A20',
  nooble: '#162C25',
  runodeck: '#DF9638',
};

const UTC_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatUtcMonthYear(iso: string | null | undefined): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  return `${UTC_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function normalizeCategory(raw: string): ProjectCategory {
  if (raw === 'systems' || raw === 'web' || raw === 'tools') return raw;
  return 'tools';
}

function hydrateSyncedRepo(entry: SyncedRepoEntry): CatalogProject {
  const curatedId = entry.curatedId || entry.id;
  const resumeMatch = resumeData.projects.find((p) => p.id === curatedId);
  const evidence = getProjectEvidence(curatedId);

  const fallbackTags = [
    ...(entry.language ? [entry.language] : []),
    ...entry.topics.slice(0, 4),
  ];

  const tech = evidence?.technologyTags?.length
    ? evidence.technologyTags
    : Array.from(new Set(fallbackTags));

  const title = resumeMatch?.title || entry.title;
  const role =
    resumeMatch?.role ||
    (entry.category === 'web'
      ? 'Web & Full-Stack Build'
      : entry.category === 'systems'
        ? 'Systems & Hardware Tooling'
        : 'Open-Source Utility');

  const description = resumeMatch?.description || entry.description;
  const problemSolved = evidence?.problemSolved || entry.description;

  return {
    id: curatedId,
    title,
    role,
    category: evidence?.category || normalizeCategory(entry.category),
    problemSolved,
    description,
    highlights: evidence?.verifiedClaims || [],
    limitations: evidence?.limitations,
    tech: tech.slice(0, 6),
    repoUrl: evidence?.sourceUrl || entry.repoUrl,
    liveUrl: entry.homepage || evidence?.liveUrl || undefined,
    pushedAt: entry.pushedAt,
    pushedLabel: formatUtcMonthYear(entry.pushedAt),
    iconPath: entry.iconPath ?? null,
    screenshotPath: entry.screenshotPath,
    shellColor: SHELL_COLORS[curatedId] || '#141414',
    sourceLabel: evidence ? 'Curated & GitHub-Synced' : 'Synced from GitHub',
    stars: entry.stars,
  };
}

const snapshot = githubSnapshot as {
  username: string;
  syncedAt: string;
  featured: SyncedRepoEntry[];
  additional: SyncedRepoEntry[];
  localScreenshots?: Record<string, string | null>;
};

export const GITHUB_SYNC_META = {
  username: snapshot.username,
  syncedAt: snapshot.syncedAt,
  syncedDateLabel: formatUtcMonthYear(snapshot.syncedAt) || 'Recently',
};

export const FEATURED_PROJECTS: CatalogProject[] = snapshot.featured.map(hydrateSyncedRepo);

const colabProject = resumeData.projects.find((p) => p.id === 'hand-sign-recognition');
const colabEvidence = getProjectEvidence('hand-sign-recognition');

const COLAB_ITEM: CatalogProject[] =
  colabProject && colabEvidence
    ? [
        {
          id: colabProject.id,
          title: colabProject.title,
          role: colabProject.role,
          category: colabEvidence.category,
          problemSolved: colabEvidence.problemSolved,
          description: colabProject.description,
          highlights: colabEvidence.verifiedClaims,
          limitations: colabEvidence.limitations,
          tech: colabEvidence.technologyTags,
          repoUrl: colabEvidence.sourceUrl,
          pushedLabel: '2024',
          iconPath: null,
          screenshotPath: snapshot.localScreenshots?.['hand-sign-recognition'] ?? null,
          shellColor: '#141414',
          sourceLabel: 'Google Colab Prototype',
        },
      ]
    : [];

export const ADDITIONAL_PROJECTS: CatalogProject[] = [
  ...snapshot.additional.map(hydrateSyncedRepo),
  ...COLAB_ITEM,
];

export const ALL_CATALOG_PROJECTS: CatalogProject[] = [
  ...FEATURED_PROJECTS,
  ...ADDITIONAL_PROJECTS,
];
