
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CmsProjectEntry } from '../lib/contentValidation';
import {
  buildPortfolioProjects,
  fetchAllPublicGitHubRepos,
  GitHubRepoRaw,
  isCacheFresh,
  PortfolioProject,
  readCachedRepos,
  writeCachedRepos,
} from '../lib/github';

const AUTO_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

// Add repository names here to hide them from your portfolio.
// Use the exact GitHub repository name, not its URL.
const HIDDEN_REPOSITORIES = [
  'repository-name-to-hide',
  // 'another-repository',
];

export interface UseGitHubProjectsResult {
  projects: PortfolioProject[];
  featuredProjects: PortfolioProject[];
  availableTechnologies: string[];
  isLoading: boolean;
  isRefreshing: boolean;
  isUsingCache: boolean;
  error: string | null;
  lastSyncedAt: number | null;
  liveRepoCount: number;
  refresh: () => Promise<void>;
}

export function useGitHubProjects(
  username: string,
  cmsProjects: CmsProjectEntry[],
): UseGitHubProjectsResult {
  const initialCache = useMemo(() => readCachedRepos(username), [username]);

  const [repos, setRepos] = useState<GitHubRepoRaw[]>(initialCache?.repos ?? []);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(
    initialCache?.fetchedAt ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(!initialCache);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isUsingCache, setIsUsingCache] = useState<boolean>(Boolean(initialCache));
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const hasReposRef = useRef<boolean>(Boolean(initialCache?.repos?.length));

  const syncRepositories = useCallback(
    async (options: { force?: boolean; silent?: boolean } = {}) => {
      const cached = readCachedRepos(username);
      if (!options.force && isCacheFresh(cached) && cached) {
        setRepos(cached.repos);
        hasReposRef.current = cached.repos.length > 0;
        setLastSyncedAt(cached.fetchedAt);
        setIsUsingCache(true);
        setIsLoading(false);
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      if (options.silent || hasReposRef.current) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const fetched = await fetchAllPublicGitHubRepos(username, controller.signal);
        setRepos(fetched);
        hasReposRef.current = fetched.length > 0;
        const now = Date.now();
        setLastSyncedAt(now);
        setIsUsingCache(false);
        writeCachedRepos(username, fetched);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to reach GitHub right now.';
        setError(message);
        if (hasReposRef.current) {
          setIsUsingCache(true);
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [username],
  );

  useEffect(() => {
    void syncRepositories({ force: false });

    const intervalId = window.setInterval(() => {
      void syncRepositories({ force: true, silent: true });
    }, AUTO_REFRESH_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
      abortRef.current?.abort();
    };
  }, [syncRepositories]);

  const projects = useMemo(() => {
    const allProjects = buildPortfolioProjects(repos, cmsProjects, username);

    return allProjects.filter((project) => {
      if (project.source === 'curated') return true;

      return !HIDDEN_REPOSITORIES.some(
        (name) => name.toLowerCase() === project.name.toLowerCase(),
      );
    });
  }, [repos, cmsProjects, username]);

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured),
    [projects],
  );

  const availableTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.technologies) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tech]) => tech);
  }, [projects]);

  const liveRepoCount = useMemo(
    () => projects.filter((p) => p.source !== 'curated').length,
    [projects],
  );

  const refresh = useCallback(async () => {
    await syncRepositories({ force: true });
  }, [syncRepositories]);

  return {
    projects,
    featuredProjects,
    availableTechnologies,
    isLoading,
    isRefreshing,
    isUsingCache,
    error,
    lastSyncedAt,
    liveRepoCount,
    refresh,
  };
}
