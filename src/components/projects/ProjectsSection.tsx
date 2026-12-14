import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  RefreshCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CmsProjectEntry } from '../../lib/contentValidation';
import { formatRelativeDate, PortfolioProject } from '../../lib/github';
import { useGitHubProjects } from '../../hooks/useGitHubProjects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ProjectModal } from './ProjectModal';

type SortOption = 'updated' | 'name' | 'stars';

interface ProjectTheme {
  cardClass: string;
  iconBg: string;
  iconColor: string;
  accentText: string;
  plateGlow: string;
}

const PROJECT_THEMES: ProjectTheme[] = [
  {
    cardClass: 'glow-card-cyan',
    iconBg: 'bg-[#39D9FF]/15 border border-[#39D9FF]/30',
    iconColor: 'text-[#39D9FF]',
    accentText: 'text-[#39D9FF]',
    plateGlow:
      'radial-gradient(280px 180px at 88% 12%, rgba(57,217,255,0.28), transparent 72%), radial-gradient(240px 160px at 14% 88%, rgba(40,123,255,0.22), transparent 72%)',
  },
  {
    cardClass: 'glow-card-emerald',
    iconBg: 'bg-[#16D6A0]/15 border border-[#16D6A0]/30',
    iconColor: 'text-[#16D6A0]',
    accentText: 'text-[#16D6A0]',
    plateGlow:
      'radial-gradient(280px 180px at 88% 12%, rgba(22,214,160,0.28), transparent 72%), radial-gradient(240px 160px at 14% 88%, rgba(200,255,22,0.14), transparent 72%)',
  },
  {
    cardClass: 'glow-card-orange',
    iconBg: 'bg-[#FF9B45]/15 border border-[#FF9B45]/30',
    iconColor: 'text-[#FF9B45]',
    accentText: 'text-[#FF9B45]',
    plateGlow:
      'radial-gradient(280px 180px at 88% 12%, rgba(255,155,69,0.28), transparent 72%), radial-gradient(240px 160px at 14% 88%, rgba(240,106,168,0.16), transparent 72%)',
  },
  {
    cardClass: 'glow-card-pink',
    iconBg: 'bg-[#F06AA8]/15 border border-[#F06AA8]/30',
    iconColor: 'text-[#F06AA8]',
    accentText: 'text-[#F06AA8]',
    plateGlow:
      'radial-gradient(280px 180px at 88% 12%, rgba(240,106,168,0.28), transparent 72%), radial-gradient(240px 160px at 14% 88%, rgba(152,117,255,0.2), transparent 72%)',
  },
  {
    cardClass: 'glow-card-violet',
    iconBg: 'bg-[#9875FF]/15 border border-[#9875FF]/30',
    iconColor: 'text-[#9875FF]',
    accentText: 'text-[#9875FF]',
    plateGlow:
      'radial-gradient(280px 180px at 88% 12%, rgba(152,117,255,0.3), transparent 72%), radial-gradient(240px 160px at 14% 88%, rgba(57,217,255,0.18), transparent 72%)',
  },
];

interface ProjectsSectionProps {
  githubUsername: string;
  githubProfileUrl: string;
  cmsProjects: CmsProjectEntry[];
}

function ProjectVisualPlate({
  project,
  githubUsername,
  theme,
  featured = false,
}: {
  project: PortfolioProject;
  githubUsername: string;
  theme: ProjectTheme;
  featured?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.coverImage && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#091322]">
        <img
          src={project.coverImage}
          alt={`${project.title} verified application screenshot`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/75 via-transparent to-transparent"
        />
      </div>
    );
  }

  const updatedLabel = formatRelativeDate(project.pushedAt || project.updatedAt);

  // Vibrant colour-lit architectural project plate (honest fallback — zero fabricated UI screenshots)
  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.12] bg-[#081122] transition-colors duration-300 group-hover:border-white/[0.22] ${
        featured ? 'p-6 sm:p-8' : 'p-5'
      }`}
      style={{
        backgroundImage: featured
          ? 'radial-gradient(360px 230px at 14% 16%, rgba(40,123,255,0.34), transparent 70%), radial-gradient(360px 230px at 88% 84%, rgba(152,117,255,0.34), transparent 70%), radial-gradient(240px 140px at 52% 95%, rgba(200,255,22,0.14), transparent 72%)'
          : theme.plateGlow,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-navy opacity-75"
      />

      <div className="relative flex items-center justify-between gap-3">
        <span className="truncate font-mono-tabular text-[11px] font-medium text-[#AAB5C7]">
          {githubUsername}/{project.repoName || project.id}
        </span>
        <img
          src="/favicon.png"
          alt=""
          width={featured ? 30 : 22}
          height={featured ? 30 : 22}
          referrerPolicy="no-referrer"
          className={`${featured ? 'h-7 w-7 rounded-lg' : 'h-5 w-5 rounded'} ring-1 ring-white/20`}
        />
      </div>

      <div className="relative my-auto py-4">
        {featured && (
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#C8FF16] uppercase">
            Primary Active Build
          </p>
        )}
        <p
          className={`font-display font-extrabold tracking-tight text-[#F7F9FF] ${
            featured ? 'mt-1.5 text-3xl sm:text-4xl' : 'text-xl'
          }`}
        >
          {project.title}
        </p>
        <p
          className={`mt-1.5 text-xs font-medium ${
            featured ? 'text-[#39D9FF]' : theme.accentText
          }`}
        >
          {project.technologies.length > 0
            ? project.technologies.slice(0, 4).join(' · ')
            : project.category}
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t border-white/12 pt-3 text-[11px] text-[#AAB5C7]">
        <span>{project.status}</span>
        <span className="font-mono-tabular">
          {updatedLabel ? `Pushed ${updatedLabel}` : 'Public Repository'}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection({
  githubUsername,
  githubProfileUrl,
  cmsProjects,
}: ProjectsSectionProps) {
  const reducedMotion = useReducedMotion();
  const {
    projects,
    availableTechnologies,
    isLoading,
    isRefreshing,
    isUsingCache,
    error,
    lastSyncedAt,
    liveRepoCount,
    refresh,
  } = useGitHubProjects(githubUsername, cmsProjects);

  const [scope, setScope] = useState<'all' | 'featured'>('all');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const featuredSpotlight = useMemo(
    () => projects.find((p) => p.featured) ?? projects[0] ?? null,
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = projects.filter((project) => {
      if (scope === 'featured' && !project.featured) return false;
      if (
        selectedTech !== 'All' &&
        !project.technologies.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase(),
        )
      ) {
        return false;
      }
      if (query) {
        const haystack = [
          project.title,
          project.repoName ?? '',
          project.description,
          project.category,
          ...project.technologies,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'stars') {
        if (b.stars !== a.stars) return b.stars - a.stars;
      }
      if (a.featured !== b.featured && sortBy === 'updated') {
        return a.featured ? -1 : 1;
      }
      const timeA = a.pushedAt ? Date.parse(a.pushedAt) : 0;
      const timeB = b.pushedAt ? Date.parse(b.pushedAt) : 0;
      return timeB - timeA;
    });
    return sorted;
  }, [projects, scope, selectedTech, sortBy, searchQuery]);

  const isDefaultView =
    scope === 'all' &&
    selectedTech === 'All' &&
    sortBy === 'updated' &&
    searchQuery.trim() === '';

  const secondaryProjects = useMemo(() => {
    if (!isDefaultView || !featuredSpotlight) return filteredProjects;
    return filteredProjects.filter((p) => p.id !== featuredSpotlight.id);
  }, [filteredProjects, featuredSpotlight, isDefaultView]);

  const syncedTimeLabel = lastSyncedAt
    ? new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(lastSyncedAt))
    : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 py-24 lg:py-32"
    >
      {/* Feathered Violet & Electric Blue Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-20 inset-x-0"
        style={{
          background:
            'radial-gradient(60% 42% at 84% 18%, rgba(152, 117, 255, 0.18), transparent 72%), radial-gradient(58% 44% at 12% 76%, rgba(40, 123, 255, 0.17), transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9875FF] text-[#050912] shadow-[0_12px_30px_-6px_rgba(152,117,255,0.65)]">
              <Layers className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#9875FF] uppercase">
              03 · Selected Creations
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
            >
              Things I&apos;ve built.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#AAB5C7]">
              Public repositories discovered automatically from GitHub, paired with
              curated context for my active builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-xs text-[#AAB5C7]">
            <span className="font-mono-tabular font-medium text-[#F7F9FF]">
              {projects.length}{' '}
              {projects.length === 1 ? 'project' : 'projects'}
              {liveRepoCount > 0 ? ` · ${liveRepoCount} live from GitHub` : ''}
            </span>
            {syncedTimeLabel && (
              <>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono-tabular text-[#AAB5C7]">
                  {isUsingCache
                    ? `Cached ${syncedTimeLabel}`
                    : `Synced ${syncedTimeLabel}`}
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => void refresh()}
              disabled={isRefreshing || isLoading}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#9875FF]/40 bg-[#101827]/90 px-4 py-1.5 text-xs font-semibold text-[#F7F9FF] transition-colors hover:border-[#C8FF16]/60 hover:text-[#C8FF16] disabled:opacity-50 whitespace-nowrap shrink-0"
              aria-label="Refresh public repositories from GitHub"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin text-[#C8FF16]' : 'text-[#9875FF]'}`}
                aria-hidden="true"
              />
              <span>{isRefreshing ? 'Refreshing' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Graceful API Error / Cached Notice Banner */}
        {error && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FF9B45]/40 bg-[#101827]/90 px-5 py-3.5 text-xs text-[#F7F9FF]"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle
                className="h-4 w-4 shrink-0 text-[#FF9B45]"
                aria-hidden="true"
              />
              <span className="text-[#F7F9FF]/90">
                {error}
                {isUsingCache
                  ? ' Showing the last cached repository snapshot.'
                  : ' Showing verified curated project details.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void refresh()}
              className="font-semibold text-[#C8FF16] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Retry sync
            </button>
          </div>
        )}

        {/* Featured Showcase Panel (StudySprint — Violet & Electric Blue Luminous Spotlight) */}
        {isDefaultView && featuredSpotlight && (
          <motion.article
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group glow-card glow-card-violet mt-12 rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setActiveProject(featuredSpotlight)}
                  className="block w-full text-left focus-visible:outline-2"
                  aria-label={`Inspect ${featuredSpotlight.title} project details`}
                >
                  <ProjectVisualPlate
                    project={featuredSpotlight}
                    githubUsername={githubUsername}
                    theme={PROJECT_THEMES[4]}
                    featured
                  />
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start">
                <p className="text-xs font-semibold">
                  <span className="text-[#C8FF16]">Featured Showcase</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span className="text-[#39D9FF]">{featuredSpotlight.category}</span>
                </p>

                <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-4xl">
                  {featuredSpotlight.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#AAB5C7] sm:text-base">
                  {featuredSpotlight.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#F7F9FF]">
                  {featuredSpotlight.technologies.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#9875FF]">
                          ·
                        </span>
                      )}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <p className="mt-3 font-mono-tabular text-xs text-[#AAB5C7]">
                  Status: {featuredSpotlight.status}
                  {featuredSpotlight.pushedAt
                    ? ` · Updated ${formatRelativeDate(featuredSpotlight.pushedAt)}`
                    : ''}
                  {featuredSpotlight.stars > 0
                    ? ` · ${featuredSpotlight.stars} stars`
                    : ''}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredSpotlight)}
                    className="btn-lime inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    <span>Explore Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {featuredSpotlight.githubUrl && (
                    <a
                      href={featuredSpotlight.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-midnight inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5 text-[#39D9FF]" aria-hidden="true" />
                      <span>View Source Code</span>
                    </a>
                  )}

                  {featuredSpotlight.liveDemoUrl && (
                    <a
                      href={featuredSpotlight.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#16D6A0]/45 bg-[#16D6A0]/10 px-5 py-2.5 text-xs font-semibold text-[#16D6A0] transition-colors hover:bg-[#16D6A0]/20 whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Filter, Sort & Search Toolbar */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#287BFF]/20 bg-[#091322]/90 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Project scope filter"
              className="inline-flex items-center rounded-xl border border-white/10 bg-[#050912] p-1"
            >
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  scope === 'all'
                    ? 'bg-[#287BFF] text-[#F7F9FF]'
                    : 'text-[#AAB5C7] hover:text-[#F7F9FF]'
                }`}
              >
                All Repositories
              </button>
              <button
                type="button"
                onClick={() => setScope('featured')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  scope === 'featured'
                    ? 'bg-[#287BFF] text-[#F7F9FF]'
                    : 'text-[#AAB5C7] hover:text-[#F7F9FF]'
                }`}
              >
                Featured
              </button>
            </div>

            {availableTechnologies.length > 0 && (
              <div
                role="group"
                aria-label="Filter projects by technology"
                className="flex flex-wrap items-center gap-1.5"
              >
                {['All', ...availableTechnologies.slice(0, 7)].map((tech) => {
                  const active = selectedTech === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setSelectedTech(tech)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#C8FF16] text-[#050912]'
                          : 'text-[#AAB5C7] hover:bg-white/[0.06] hover:text-[#F7F9FF]'
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex items-center">
              <ArrowDownUp
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#39D9FF]"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort repositories"
                className="min-h-[40px] w-full sm:w-auto appearance-none rounded-xl border border-white/12 bg-[#050912] pl-8 pr-7 text-xs font-semibold text-[#F7F9FF] focus:border-[#39D9FF] focus:outline-none"
              >
                <option value="updated">Sort: Recently updated</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="stars">Sort: Most stars</option>
              </select>
            </div>

            <div className="relative w-full sm:w-60">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#39D9FF]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories..."
                aria-label="Search repositories by name or technology"
                className="min-h-[40px] w-full rounded-xl border border-white/12 bg-[#050912] pl-9 pr-8 text-xs text-[#F7F9FF] placeholder:text-[#76839A] focus:border-[#C8FF16] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#AAB5C7] hover:text-[#F7F9FF]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && projects.length === 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[0, 1].map((skeleton) => (
              <div
                key={skeleton}
                className="glow-card glow-card-cyan rounded-3xl p-6 space-y-4 animate-pulse"
              >
                <div className="aspect-[16/10] w-full rounded-2xl bg-white/[0.06]" />
                <div className="h-5 w-1/2 rounded bg-white/[0.08]" />
                <div className="h-4 w-4/5 rounded bg-white/[0.06]" />
              </div>
            ))}
          </div>
        ) : secondaryProjects.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryProjects.map((project, index) => {
              const theme = PROJECT_THEMES[index % PROJECT_THEMES.length];
              const updatedLabel = formatRelativeDate(
                project.pushedAt || project.updatedAt,
              );
              return (
                <motion.article
                  key={project.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.08, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group glow-card ${theme.cardClass} flex flex-col justify-between rounded-3xl p-6`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.iconBg} ${theme.iconColor}`}
                      >
                        <Code2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Open ${project.title} details`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#050912]/60 text-[#AAB5C7] transition-colors group-hover:border-white/25 group-hover:text-[#F7F9FF]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="block w-full text-left"
                      aria-label={`Inspect ${project.title} details`}
                    >
                      <ProjectVisualPlate
                        project={project}
                        githubUsername={githubUsername}
                        theme={theme}
                      />
                    </button>

                    <div className="mt-5 flex items-center justify-between gap-2 text-xs">
                      <span className={`truncate font-semibold ${theme.accentText}`}>
                        {project.featured ? 'Featured · ' : ''}
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-2.5 font-mono-tabular text-[#AAB5C7] shrink-0">
                        {project.stars > 0 && (
                          <span className="inline-flex items-center gap-1 text-[#C8FF16]">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            {project.stars}
                          </span>
                        )}
                        {updatedLabel && <span>{updatedLabel}</span>}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F7F9FF]">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left transition-colors hover:text-[#C8FF16]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C7]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 space-y-4">
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#F7F9FF]/90">
                        {project.technologies.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                            )}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 text-[#C8FF16] transition-opacity hover:opacity-85"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#F7F9FF]/90 transition-colors hover:text-[#39D9FF]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Source Code</span>
                        </a>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 ${theme.accentText} transition-opacity hover:opacity-85`}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#287BFF]/25 bg-[#091322]/90 p-10 text-center">
            <FolderGit2
              className="mx-auto h-7 w-7 text-[#39D9FF]"
              aria-hidden="true"
            />
            <p className="mt-3 font-display text-base font-bold text-[#F7F9FF]">
              No matching repositories
            </p>
            <p className="mt-1 text-sm text-[#AAB5C7]">
              Adjust your search term or reset the active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setSelectedTech('All');
                setSortBy('updated');
                setSearchQuery('');
              }}
              className="btn-lime mt-5 inline-flex items-center rounded-full px-5 py-2 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Direct GitHub Profile Link */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#AAB5C7]">
          <p>
            New public repositories pushed to{' '}
            <span className="font-mono-tabular font-semibold text-[#39D9FF]">
              @{githubUsername}
            </span>{' '}
            appear here automatically.
          </p>
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#C8FF16] transition-opacity hover:opacity-85"
          >
            <span>Browse all repositories on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Detailed Project Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            githubUsername={githubUsername}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
