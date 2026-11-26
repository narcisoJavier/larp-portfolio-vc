#!/usr/bin/env node
/**
 * Syncs adaptive featured & recent projects from GitHub into
 * src/data/githubProjects.generated.json while preserving curated flagship
 * overrides and auto-detecting local screenshots in public/projects/.
 *
 * Run locally:  npm run sync-github
 * Scheduled:    .github/workflows/sync-github-projects.yml (weekly PR)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'githubProjects.generated.json');
const SCREENSHOTS_DIR = path.join(ROOT_DIR, 'public', 'projects');
const ICONS_DIR = path.join(ROOT_DIR, 'public', 'projects', 'icons');

const USERNAME = process.env.GITHUB_USERNAME || 'narcisoJavier';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

/** Repos that belong to this portfolio itself, client/personal sites, or tiny classroom exercises. */
const EXCLUDED_REPOS = new Set([
  'larp-portfolio-vc',
  'kollene-web-portfolio',
  'kollene-architecture-portfolio',
  'monthsary-website-githubhosting',
  'cs312-team6',
  '9379-team2-dockeractivity',
  'cs311-apacheant',
  'minigame-web3',
  'smtpbert',
  'pywi',
  'musync',
  'uznir',
  'data-mining',
  'cs316-m2m',
  'cfg_translator_project_cs2223',
  'cs311-go-programming-language',
  'smart-tourism-crowd',
  'tagalog-topic-and-sentiment-analysis',
  'meme-ology',
  'quizmaker-ocr',
]);

/** Curated repo metadata keys matching src/data/projectEvidence.ts IDs. */
const CURATED_REPO_MAP = {
  tether: { id: 'tether', tier: 'flagship', category: 'systems', boost: 45 },
  geocradle: { id: 'geocradle', tier: 'flagship', category: 'web', boost: 44 },
  'webdev_campus-navigator_cs312': { id: 'campus-nav', tier: 'flagship', category: 'systems', boost: 42 },
  multitask_contextswitch: { id: 'multitask-contextswitch', tier: 'flagship', category: 'tools', boost: 38 },
  'opencode-vscode-setup': { id: 'opencode-setup', tier: 'secondary', category: 'systems', boost: 18 },
};

const SCREENSHOT_EXTS = ['.webp', '.png', '.jpg', '.jpeg'];
const ICON_EXTS = ['.png', '.webp', '.svg', '.jpg', '.jpeg'];

function slugifyRepo(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function findLocalScreenshot(slug) {
  if (!fs.existsSync(SCREENSHOTS_DIR)) return null;
  for (const ext of SCREENSHOT_EXTS) {
    const candidate = path.join(SCREENSHOTS_DIR, `${slug}${ext}`);
    if (fs.existsSync(candidate)) {
      return `/projects/${slug}${ext}`;
    }
  }
  return null;
}

function findLocalIcon(slug) {
  if (!fs.existsSync(ICONS_DIR)) return null;
  for (const ext of ICON_EXTS) {
    const candidate = path.join(ICONS_DIR, `${slug}${ext}`);
    if (fs.existsSync(candidate)) {
      return `/projects/icons/${slug}${ext}`;
    }
  }
  return null;
}

function inferCategory(repo) {
  const haystack = [
    repo.name,
    repo.description || '',
    repo.language || '',
    ...(repo.topics || []),
  ]
    .join(' ')
    .toLowerCase();

  if (/(gis|map|web-app|react|next|vite|leaflet|vercel|frontend)/.test(haystack)) {
    return 'web';
  }
  if (/(docker|microservice|go|golang|ssh|tailscale|smtp|gateway|linux|kernel|power|rust|arduino)/.test(haystack)) {
    return 'systems';
  }
  return 'tools';
}

function cleanDescription(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .trim()
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s{2,}/g, ' ');
}

function cleanHomepage(homepage, repoUrl) {
  if (!homepage || typeof homepage !== 'string') return null;
  const trimmed = homepage.trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return null;
  if (trimmed.toLowerCase().includes('github.com/')) return null;
  if (trimmed.toLowerCase() === repoUrl.toLowerCase()) return null;
  return trimmed;
}

function scoreRepo(repo, curated, nowMs) {
  let score = 0;

  // Curated verified flagships get a steady baseline so proven builds stay visible
  if (curated) {
    score += curated.boost;
  }

  // Real description signal (undocumented repos are filtered unless curated)
  if (repo.description && repo.description.trim().length >= 25) {
    score += 14;
  }

  // Live deployed demo URL
  if (cleanHomepage(repo.homepage, repo.html_url)) {
    score += 12;
  }

  // Topics indicate maintained documentation
  const topicCount = Array.isArray(repo.topics) ? repo.topics.length : 0;
  score += Math.min(topicCount * 2, 10);

  // Community stars
  score += Math.min((repo.stargazers_count || 0) * 6, 18);

  // Recency boost (up to +22 for active pushes within the last 180 days)
  const pushedMs = Date.parse(repo.pushed_at || repo.updated_at || '');
  if (!Number.isNaN(pushedMs)) {
    const ageDays = Math.max(0, (nowMs - pushedMs) / (1000 * 60 * 60 * 24));
    if (ageDays <= 30) score += 22;
    else if (ageDays <= 90) score += 16;
    else if (ageDays <= 180) score += 10;
    else if (ageDays <= 365) score += 5;
  }

  return Math.round(score);
}

async function fetchPublicRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'narciso-portfolio-github-sync',
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }

  const url = `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=updated`;
  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected GitHub API response shape');
  }
  return data;
}

async function main() {
  const repos = await fetchPublicRepos();
  const nowMs = Date.now();
  const syncedAt = new Date(nowMs).toISOString();

  const ranked = repos
    .filter((repo) => {
      if (!repo || repo.fork || repo.archived || repo.disabled) return false;
      const key = String(repo.name || '').toLowerCase();
      if (EXCLUDED_REPOS.has(key)) return false;

      const curated = CURATED_REPO_MAP[key];
      const hasDescription = Boolean(repo.description && repo.description.trim().length >= 15);
      // Only include non-curated repos that actually have a written description on GitHub
      return Boolean(curated || hasDescription);
    })
    .map((repo) => {
      const key = String(repo.name).toLowerCase();
      const curated = CURATED_REPO_MAP[key] || null;
      const id = curated ? curated.id : slugifyRepo(repo.name);
      const homepage = cleanHomepage(repo.homepage, repo.html_url);
      const score = scoreRepo(repo, curated, nowMs);

      return {
        id,
        repoName: repo.name,
        title: repo.name,
        description: cleanDescription(repo.description),
        language: repo.language || null,
        topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [],
        stars: repo.stargazers_count || 0,
        pushedAt: repo.pushed_at || repo.updated_at || null,
        createdAt: repo.created_at || null,
        repoUrl: repo.html_url,
        homepage,
        category: curated ? curated.category : inferCategory(repo),
        curatedId: curated ? curated.id : null,
        iconPath: findLocalIcon(id),
        screenshotPath: findLocalScreenshot(id),
        score,
      };
    })
    .sort((a, b) => b.score - a.score || (b.pushedAt || '').localeCompare(a.pushedAt || ''));

  // Always reserve top 4 as featured and up to 5 additional GitHub repos for the compact More Work list
  const featured = ranked.slice(0, 4);
  const additional = ranked.slice(4, 9);

  const payload = {
    username: USERNAME,
    syncedAt,
    strategy: 'curated-flagship-plus-github-activity',
    featured,
    additional,
    localScreenshots: {
      'hand-sign-recognition': findLocalScreenshot('hand-sign-recognition'),
    },
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

  console.log(`Synced ${ranked.length} eligible repos for @${USERNAME}`);
  console.log('Featured:', featured.map((r) => `${r.repoName} (${r.score})`).join(', '));
  console.log('Additional:', additional.map((r) => `${r.repoName} (${r.score})`).join(', '));
}

main().catch((err) => {
  console.error('[sync-github-projects] Failed:', err.message);
  process.exit(1);
});
