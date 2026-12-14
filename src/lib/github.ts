import {
  CmsProjectEntry,
  isSafeAssetUrl,
  isSafeHttpUrl,
} from './contentValidation';

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  disabled?: boolean;
  private?: boolean;
  size: number;
  stargazers_count: number;
  forks_count: number;
  default_branch?: string;
}

export interface PortfolioProject {
  id: string;
  repoName?: string;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  description: string;
  overview?: string;
  problem?: string;
  designApproach?: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  coverImage: string;
  source: 'github' | 'curated' | 'merged';
  primaryLanguage: string | null;
  topics: string[];
  stars: number;
  forks: number;
  createdAt?: string;
  updatedAt?: string;
  pushedAt?: string;
  defaultBranch?: string;
}

export interface SafeMarkdownBlock {
  type: 'heading' | 'paragraph' | 'list' | 'code';
  text?: string;
  level?: number;
  items?: string[];
}

const CACHE_KEY_PREFIX = 'rm_portfolio_github_repos_v2_';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const FEATURED_TOPIC = 'portfolio-featured';
const HIDDEN_TOPIC = 'portfolio-hidden';

interface RepoCachePayload {
  fetchedAt: number;
  repos: GitHubRepoRaw[];
}

export function readCachedRepos(username: string): RepoCachePayload | null {
  try {
    const raw = window.localStorage.getItem(`${CACHE_KEY_PREFIX}${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RepoCachePayload;
    if (!parsed || !Array.isArray(parsed.repos) || typeof parsed.fetchedAt !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeCachedRepos(username: string, repos: GitHubRepoRaw[]): void {
  try {
    const payload: RepoCachePayload = {
      fetchedAt: Date.now(),
      repos,
    };
    window.localStorage.setItem(
      `${CACHE_KEY_PREFIX}${username}`,
      JSON.stringify(payload),
    );
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function isCacheFresh(cache: RepoCachePayload | null): boolean {
  if (!cache) return false;
  return Date.now() - cache.fetchedAt < CACHE_TTL_MS;
}

/**
 * Fetches all public repositories for a GitHub username with automatic pagination.
 * Uses only the unauthenticated public GitHub REST API — no secrets or tokens.
 */
export async function fetchAllPublicGitHubRepos(
  username: string,
  signal?: AbortSignal,
): Promise<GitHubRepoRaw[]> {
  const safeUser = encodeURIComponent(username.trim());
  const allRepos: GitHubRepoRaw[] = [];
  let page = 1;
  const maxPages = 10; // Safety ceiling (up to 1,000 public repos)

  while (page <= maxPages) {
    const url = `https://api.github.com/users/${safeUser}/repos?type=public&per_page=100&sort=pushed&page=${page}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal,
    });

    if (response.status === 403 || response.status === 429) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      if (remaining === '0' || response.status === 429) {
        throw new Error(
          'GitHub public API rate limit reached. Showing available cached project data.',
        );
      }
      throw new Error('GitHub API temporarily declined the request.');
    }

    if (!response.ok) {
      throw new Error(`Unable to fetch GitHub repositories (HTTP ${response.status}).`);
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Unexpected response format from GitHub API.');
    }

    const validPage = data.filter(
      (item): item is GitHubRepoRaw =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as GitHubRepoRaw).id === 'number' &&
        typeof (item as GitHubRepoRaw).name === 'string' &&
        typeof (item as GitHubRepoRaw).html_url === 'string',
    );

    allRepos.push(...validPage);

    const linkHeader = response.headers.get('link') || '';
    const hasNext = /rel="next"/i.test(linkHeader);
    if (!hasNext || validPage.length < 100) {
      break;
    }
    page += 1;
  }

  return allRepos;
}

function formatRepoTitle(name: string): string {
  if (/^[a-z0-9-]+$/i.test(name) && name.includes('-')) {
    return name
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }
  return name;
}

function normalizeTopicLabel(topic: string): string {
  const map: Record<string, string> = {
    ai: 'AI',
    ml: 'ML',
    ui: 'UI',
    ux: 'UX',
    css: 'CSS',
    html: 'HTML',
    js: 'JavaScript',
    ts: 'TypeScript',
    typescript: 'TypeScript',
    javascript: 'JavaScript',
    react: 'React',
    vite: 'Vite',
    python: 'Python',
    nextjs: 'Next.js',
    tailwindcss: 'Tailwind CSS',
    edtech: 'EdTech',
    jee: 'JEE',
  };
  const lower = topic.toLowerCase();
  if (map[lower]) return map[lower];
  return topic
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function normalizeHomepageUrl(raw: string | null | undefined): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return '';
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return isSafeHttpUrl(candidate) ? candidate : '';
}

/**
 * Filters public GitHub repositories according to portfolio rules and merges with CMS overrides.
 */
export function buildPortfolioProjects(
  repos: GitHubRepoRaw[],
  cmsProjects: CmsProjectEntry[],
  username: string,
): PortfolioProject[] {
  const usernameLower = username.toLowerCase();
  const cmsByRepo = new Map<string, CmsProjectEntry>();
  const matchedCmsIds = new Set<string>();

  for (const cms of cmsProjects) {
    if (cms.repoName) {
      cmsByRepo.set(cms.repoName.toLowerCase(), cms);
    }
  }

  const projects: PortfolioProject[] = [];

  for (const repo of repos) {
    const topics = Array.isArray(repo.topics)
      ? repo.topics.map((t) => String(t).toLowerCase().trim()).filter(Boolean)
      : [];

    const isHidden = topics.includes(HIDDEN_TOPIC);
    const isFeaturedByTopic = topics.includes(FEATURED_TOPIC);

    // Exclude private, forks, archived, disabled, explicitly hidden, empty repos, and profile README repo
    if (repo.private || repo.fork || repo.archived || repo.disabled || isHidden) {
      continue;
    }

    const isProfileRepo = repo.name.toLowerCase() === usernameLower;
    if ((isProfileRepo || repo.size === 0) && !isFeaturedByTopic) {
      continue;
    }

    const htmlUrl = isSafeHttpUrl(repo.html_url) ? repo.html_url : '';
    if (!htmlUrl) continue;

    const cmsMatch = cmsByRepo.get(repo.name.toLowerCase());
    if (cmsMatch) {
      matchedCmsIds.add(cmsMatch.id);
    }

    const displayTopics = topics
      .filter((t) => t !== FEATURED_TOPIC && t !== HIDDEN_TOPIC)
      .map(normalizeTopicLabel);

    const techSet = new Set<string>();
    if (cmsMatch) {
      cmsMatch.technologies.forEach((t) => techSet.add(t));
    }
    if (repo.language) {
      techSet.add(repo.language);
    }
    displayTopics.forEach((t) => techSet.add(t));

    const githubHomepage = normalizeHomepageUrl(repo.homepage);
    const liveDemoUrl =
      githubHomepage || (cmsMatch && isSafeHttpUrl(cmsMatch.liveDemoUrl) ? cmsMatch.liveDemoUrl : '');

    const rawDescription =
      cmsMatch?.description ||
      (repo.description && repo.description.trim()) ||
      (repo.name.toLowerCase().endsWith('.github.io')
        ? 'Public web project hosted directly on GitHub Pages.'
        : `Public ${repo.language ? `${repo.language} ` : ''}repository published on GitHub.`);

    projects.push({
      id: cmsMatch?.id || `gh-${repo.id}`,
      repoName: repo.name,
      title: cmsMatch?.title || formatRepoTitle(repo.name),
      category:
        cmsMatch?.category ||
        (repo.name.toLowerCase().endsWith('.github.io')
          ? 'Web Experience'
          : repo.language
            ? `${repo.language} Project`
            : 'Public Repository'),
      status: cmsMatch?.status || 'Public on GitHub',
      featured: Boolean(isFeaturedByTopic || cmsMatch?.featured),
      description: rawDescription,
      overview: cmsMatch?.overview,
      problem: cmsMatch?.problem,
      designApproach: cmsMatch?.designApproach,
      features: cmsMatch?.features || [],
      technologies: Array.from(techSet),
      githubUrl: htmlUrl,
      liveDemoUrl,
      coverImage: cmsMatch && isSafeAssetUrl(cmsMatch.coverImage) ? cmsMatch.coverImage : '',
      source: cmsMatch ? 'merged' : 'github',
      primaryLanguage: repo.language,
      topics: displayTopics,
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      forks: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
      createdAt: repo.created_at,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      defaultBranch: repo.default_branch || 'main',
    });
  }

  // Include any curated CMS projects that weren't present in the live repo list (e.g., offline fallback or CMS-only entry)
  for (const cms of cmsProjects) {
    if (matchedCmsIds.has(cms.id)) continue;
    projects.push({
      id: cms.id,
      repoName: cms.repoName,
      title: cms.title,
      category: cms.category,
      status: cms.status,
      featured: cms.featured,
      description: cms.description,
      overview: cms.overview,
      problem: cms.problem,
      designApproach: cms.designApproach,
      features: cms.features,
      technologies: cms.technologies,
      githubUrl: cms.githubUrl,
      liveDemoUrl: cms.liveDemoUrl,
      coverImage: cms.coverImage,
      source: 'curated',
      primaryLanguage: cms.technologies[0] || null,
      topics: [],
      stars: 0,
      forks: 0,
    });
  }

  // Sort: featured first, then most recently pushed/updated
  projects.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const timeA = a.pushedAt ? Date.parse(a.pushedAt) : 0;
    const timeB = b.pushedAt ? Date.parse(b.pushedAt) : 0;
    return timeB - timeA;
  });

  return projects;
}

function decodeBase64Utf8(base64: string): string {
  const cleaned = base64.replace(/\s/g, '');
  const binary = window.atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

/**
 * Strips raw HTML tags and converts basic Markdown syntax into safe, structured React-renderable blocks.
 * Never renders untrusted HTML via dangerouslySetInnerHTML.
 */
export function parseSafeMarkdown(markdown: string): SafeMarkdownBlock[] {
  const stripped = markdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\r\n/g, '\n');

  const lines = stripped.split('\n');
  const blocks: SafeMarkdownBlock[] = [];
  let inCodeFence = false;
  let codeLines: string[] = [];
  let listItems: string[] = [];

  const cleanInline = (line: string): string =>
    line
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // strip inline image syntax
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // keep readable link label
      .replace(/[*_`~]/g, '')
      .trim();

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: [...listItems] });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      flushList();
      if (inCodeFence) {
        if (codeLines.length > 0) {
          blocks.push({ type: 'code', text: codeLines.join('\n') });
        }
        codeLines = [];
        inCodeFence = false;
      } else {
        inCodeFence = true;
      }
      continue;
    }

    if (inCodeFence) {
      codeLines.push(rawLine);
      continue;
    }

    if (!trimmed) {
      flushList();
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      flushList();
      const text = cleanInline(headingMatch[2]);
      if (text) {
        blocks.push({
          type: 'heading',
          level: headingMatch[1].length,
          text,
        });
      }
      continue;
    }

    const bulletMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    if (bulletMatch) {
      const text = cleanInline(bulletMatch[1]);
      if (text) listItems.push(text);
      continue;
    }

    flushList();
    const paragraphText = cleanInline(trimmed);
    if (paragraphText) {
      blocks.push({ type: 'paragraph', text: paragraphText });
    }

    if (blocks.length >= 14) break; // Keep modal preview concise and crisp
  }

  flushList();
  return blocks;
}

const readmeMemoryCache = new Map<string, SafeMarkdownBlock[]>();

export async function fetchSafeRepoReadme(
  username: string,
  repoName: string,
  signal?: AbortSignal,
): Promise<SafeMarkdownBlock[]> {
  const key = `${username}/${repoName}`.toLowerCase();
  const cached = readmeMemoryCache.get(key);
  if (cached) return cached;

  const response = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`,
    {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    },
  );

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as { content?: string; encoding?: string };
  if (!data.content || data.encoding !== 'base64') {
    return [];
  }

  const decoded = decodeBase64Utf8(data.content);
  const blocks = parseSafeMarkdown(decoded);
  readmeMemoryCache.set(key, blocks);
  return blocks;
}

export function formatRelativeDate(isoDate?: string): string {
  if (!isoDate) return '';
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return '';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(timestamp));
}
