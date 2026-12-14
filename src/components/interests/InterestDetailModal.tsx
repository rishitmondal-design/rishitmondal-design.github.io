import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  BookOpen,
  Box,
  Brain,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Figma,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  MessageSquare,
  Palette,
  Rocket,
  Search,
  Server,
  Sigma,
  Sparkles,
  Terminal,
  Wand2,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CuriosityPillar,
  InterestToolIconKey,
} from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface InterestDetailModalProps {
  pillars: CuriosityPillar[];
  activePillar: CuriosityPillar;
  onSelectPillar: (id: string) => void;
  onClose: () => void;
}

const TOOL_ICON_MAP: Record<InterestToolIconKey, typeof Sparkles> = {
  message: MessageSquare,
  sparkles: Sparkles,
  brain: Brain,
  cpu: Cpu,
  wand: Wand2,
  zap: Zap,
  globe: Globe,
  code: Code2,
  terminal: Terminal,
  book: BookOpen,
  figma: Figma,
  palette: Palette,
  layers: Layers,
  rocket: Rocket,
  git: GitBranch,
  cloud: Cloud,
  atom: Atom,
  layout: Layout,
  wind: Wind,
  server: Server,
  box: Box,
  database: Database,
  compass: Compass,
  sigma: Sigma,
  graduation: GraduationCap,
};

const PILLAR_ACCENTS: Record<
  string,
  {
    glowClass: string;
    accentHex: string;
    textClass: string;
    softBgClass: string;
    borderClass: string;
    tabActiveClass: string;
  }
> = {
  ai: {
    glowClass: 'glow-card-lime',
    accentHex: '#C8FF16',
    textClass: 'text-[#C8FF16]',
    softBgClass: 'bg-[#C8FF16]/12',
    borderClass: 'border-[#C8FF16]/35',
    tabActiveClass: 'bg-[#C8FF16] text-[#050912]',
  },
  creation: {
    glowClass: 'glow-card-cyan',
    accentHex: '#39D9FF',
    textClass: 'text-[#39D9FF]',
    softBgClass: 'bg-[#39D9FF]/12',
    borderClass: 'border-[#39D9FF]/35',
    tabActiveClass: 'bg-[#39D9FF] text-[#050912]',
  },
  technology: {
    glowClass: 'glow-card-violet',
    accentHex: '#9875FF',
    textClass: 'text-[#A98BFF]',
    softBgClass: 'bg-[#9875FF]/14',
    borderClass: 'border-[#9875FF]/35',
    tabActiveClass: 'bg-[#9875FF] text-[#050912]',
  },
  learning: {
    glowClass: 'glow-card-emerald',
    accentHex: '#16D6A0',
    textClass: 'text-[#16D6A0]',
    softBgClass: 'bg-[#16D6A0]/12',
    borderClass: 'border-[#16D6A0]/35',
    tabActiveClass: 'bg-[#16D6A0] text-[#050912]',
  },
};

function getStageTextColor(stage: string): string {
  const normalized = stage.toLowerCase();
  if (normalized.includes('building') || normalized.includes('using')) {
    return 'text-[#C8FF16]';
  }
  if (normalized.includes('comfortable')) {
    return 'text-[#39D9FF]';
  }
  if (normalized.includes('studying') || normalized.includes('practicing')) {
    return 'text-[#16D6A0]';
  }
  return 'text-[#A98BFF]';
}

export function InterestDetailModal({
  pillars,
  activePillar,
  onSelectPillar,
  onClose,
}: InterestDetailModalProps) {
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const accent = PILLAR_ACCENTS[activePillar.id] ?? PILLAR_ACCENTS.ai;

  // Reset subgroup filter & search cleanly whenever switching interest tabs
  useEffect(() => {
    setSelectedGroup('All');
    setSearchQuery('');
  }, [activePillar.id]);

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Keyboard accessibility (Escape to close, lock body scroll, focus close button on open only)
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, []);

  const availableGroups = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of activePillar.items) {
      if (item.group && !seen.has(item.group)) {
        seen.add(item.group);
        list.push(item.group);
      }
    }
    return list;
  }, [activePillar.items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activePillar.items.filter((item) => {
      if (selectedGroup !== 'All' && item.group !== selectedGroup) {
        return false;
      }
      if (q) {
        const haystack = `${item.name} ${item.group} ${item.stage} ${item.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activePillar.items, selectedGroup, searchQuery]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070C]/82 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interest-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.article
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className={`glow-card ${accent.glowClass} relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#070E1A]/95 backdrop-blur-xl`}
      >
        {/* Top Luminous Accent Hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-85"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accent.accentHex} 50%, transparent 100%)`,
          }}
        />

        {/* Modal Header */}
        <div className="border-b border-white/10 px-5 pt-5 pb-4 sm:px-8 sm:pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold">
                <span className={`font-mono-tabular ${accent.textClass}`}>
                  {activePillar.index}
                </span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className={accent.textClass}>{activePillar.focusArea}</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className="font-mono-tabular text-[#AAB5C7]">
                  {activePillar.items.length} items
                </span>
              </p>

              <h3
                id="interest-modal-title"
                className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-3xl"
              >
                {activePillar.title}
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#AAB5C7]">
                {activePillar.summary}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close interest explorer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0D1626] text-[#F7F9FF] transition-colors hover:border-[#C8FF16]/60 hover:text-[#C8FF16]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Quick Category Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Switch interest category"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {pillars.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              const tabAccent = PILLAR_ACCENTS[pillar.id] ?? PILLAR_ACCENTS.ai;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? tabAccent.tabActiveClass
                      : 'border border-white/10 bg-white/[0.03] text-[#AAB5C7] hover:border-white/25 hover:text-[#F7F9FF]'
                  }`}
                >
                  {pillar.shortTitle || pillar.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#050A14]/75 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div
            role="group"
            aria-label="Filter items by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {['All', ...availableGroups].map((groupName) => {
              const active = selectedGroup === groupName;
              return (
                <button
                  key={groupName}
                  type="button"
                  onClick={() => setSelectedGroup(groupName)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? `${accent.softBgClass} ${accent.textClass} border ${accent.borderClass}`
                      : 'text-[#AAB5C7] hover:bg-white/[0.05] hover:text-[#F7F9FF]'
                  }`}
                >
                  {groupName}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-56">
            <Search
              className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${accent.textClass}`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={`Search ${activePillar.shortTitle || 'tools'}...`}
              aria-label={`Search items inside ${activePillar.title}`}
              className="min-h-[38px] w-full rounded-xl border border-white/12 bg-[#070E1A] pl-8 pr-8 text-xs text-[#F7F9FF] placeholder:text-[#76839A] focus:border-[#C8FF16] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear filter search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#AAB5C7] hover:text-[#F7F9FF]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Tools & Exploration Grid */}
        <div className="overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const ItemIcon =
                  (item.icon && TOOL_ICON_MAP[item.icon]) || Sparkles;
                return (
                  <div
                    key={`${activePillar.id}-${item.name}`}
                    className="group/item flex items-start gap-3.5 rounded-2xl border border-white/[0.09] bg-[#0B1424]/75 p-4 transition-colors duration-200 hover:border-white/20 hover:bg-[#0F1B30]/85"
                  >
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.softBgClass} ${accent.borderClass} ${accent.textClass}`}
                    >
                      <ItemIcon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-[15px] font-bold leading-snug text-[#F7F9FF]">
                          {item.name}
                        </h4>
                        <span
                          className={`text-[11px] font-semibold whitespace-nowrap ${getStageTextColor(
                            item.stage,
                          )}`}
                        >
                          {item.stage}
                        </span>
                      </div>

                      <p className="mt-1 text-xs leading-relaxed text-[#AAB5C7]">
                        {item.description}
                      </p>

                      <p className="mt-2 text-[11px] font-medium text-[#76839A]">
                        {item.group}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#050A14]/70 p-8 text-center">
              <p className="font-display text-sm font-bold text-[#F7F9FF]">
                No matching tools found
              </p>
              <p className="mt-1 text-xs text-[#AAB5C7]">
                Try another search term or reset the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('All');
                  setSearchQuery('');
                }}
                className="btn-lime mt-4 inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-xs font-bold"
              >
                Show all items
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#040811]/90 px-5 py-3.5 sm:px-8">
          <p className="text-xs text-[#8D9CB0]">
            Presented honestly as active interests, tools explored, and areas I&apos;m learning.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-1.5 text-xs font-semibold text-[#F7F9FF] transition-colors hover:border-[#C8FF16]/55 hover:text-[#C8FF16] whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </motion.article>
    </div>
  );
}
