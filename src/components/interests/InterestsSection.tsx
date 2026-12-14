import { useMemo } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Cpu,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { InterestsContent } from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { InterestDetailModal } from './InterestDetailModal';

interface InterestsSectionProps {
  interests: InterestsContent;
  activeInterestId: string | null;
  onSelectInterest: (id: string | null) => void;
}

const PILLAR_THEMES = [
  {
    cardClass: 'glow-card-lime',
    iconBg: 'bg-[#C8FF16]/14 border border-[#C8FF16]/35 text-[#C8FF16]',
    accentText: 'text-[#C8FF16]',
    Icon: BrainCircuit,
  },
  {
    cardClass: 'glow-card-cyan',
    iconBg: 'bg-[#39D9FF]/15 border border-[#39D9FF]/35 text-[#39D9FF]',
    accentText: 'text-[#39D9FF]',
    Icon: Palette,
  },
  {
    cardClass: 'glow-card-violet',
    iconBg: 'bg-[#9875FF]/15 border border-[#9875FF]/35 text-[#A98BFF]',
    accentText: 'text-[#A98BFF]',
    Icon: Cpu,
  },
  {
    cardClass: 'glow-card-emerald',
    iconBg: 'bg-[#16D6A0]/15 border border-[#16D6A0]/35 text-[#16D6A0]',
    accentText: 'text-[#16D6A0]',
    Icon: BookOpen,
  },
];

export function InterestsSection({
  interests,
  activeInterestId,
  onSelectInterest,
}: InterestsSectionProps) {
  const reducedMotion = useReducedMotion();

  const activePillar = useMemo(
    () => interests.pillars.find((pillar) => pillar.id === activeInterestId) ?? null,
    [interests.pillars, activeInterestId],
  );

  return (
    <>
      {/* SECTION 04 — INTERACTIVE INTERESTS (Seamless Emerald & Cyan Ambient Lighting) */}
      <section
        id="interests"
        aria-labelledby="interests-heading"
        className="relative scroll-mt-20 py-24 lg:py-32"
      >
        {/* Feathered Emerald & Cyan Atmospheric Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-20 inset-x-0"
          style={{
            background:
              'radial-gradient(60% 44% at 14% 24%, rgba(22, 214, 160, 0.17), transparent 72%), radial-gradient(58% 44% at 88% 76%, rgba(57, 217, 255, 0.15), transparent 74%)',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16D6A0] text-[#050912] shadow-[0_12px_30px_-6px_rgba(22,214,160,0.65)]">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#16D6A0] uppercase">
                04 · Focus &amp; Curiosity
              </p>
              <h2
                id="interests-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
              >
                {interests.sectionTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#AAB5C7] sm:text-base">
                Select any interest card to explore the AI tools, creative platforms,
                technologies, and study areas I actively work with.
              </p>
            </div>

            <p className="text-xs font-semibold text-[#C8FF16]">
              Click any card to explore tools &amp; stack
            </p>
          </div>

          {/* 4 Interactive Colour-Coded Interest Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {interests.pillars.map((pillar, index) => {
              const theme = PILLAR_THEMES[index % PILLAR_THEMES.length];
              const Icon = theme.Icon;
              const isOpen = activeInterestId === pillar.id;
              const previewItems = pillar.items.slice(0, 4);
              const remainingCount = Math.max(pillar.items.length - previewItems.length, 0);

              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => onSelectInterest(pillar.id)}
                  aria-haspopup="dialog"
                  aria-expanded={isOpen}
                  aria-label={`Explore ${pillar.title} (${pillar.items.length} items)`}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.07, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group glow-card ${theme.cardClass} flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl p-7 text-left sm:p-8`}
                >
                  <div className="w-full">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${theme.iconBg}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono-tabular text-xs font-bold ${theme.accentText}`}
                        >
                          {pillar.index}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#050912]/60 text-[#AAB5C7] transition-all duration-200 group-hover:border-white/25 group-hover:text-[#F7F9FF]">
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>

                    <p
                      className={`mt-6 text-xs font-semibold tracking-wide ${theme.accentText}`}
                    >
                      {pillar.focusArea}
                    </p>

                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F7F9FF] transition-colors group-hover:text-white">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#AAB5C7] sm:text-base">
                      {pillar.summary}
                    </p>
                  </div>

                  {/* Interactive Preview & Action Footer */}
                  <div className="mt-6 w-full border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#C7D2E2]">
                      {previewItems.map((item, idx) => (
                        <span
                          key={item.name}
                          className="inline-flex items-center gap-2"
                        >
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                          )}
                          <span className="font-medium">{item.name}</span>
                        </span>
                      ))}
                      {remainingCount > 0 && (
                        <span className={`font-mono-tabular font-semibold ${theme.accentText}`}>
                          +{remainingCount} more
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between text-xs font-semibold">
                      <span className="font-mono-tabular text-[#8D9CB0]">
                        {pillar.items.length} tools &amp; topics
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 ${theme.accentText} transition-transform duration-200 group-hover:translate-x-0.5`}
                      >
                        <span>Explore details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — TECHNOLOGIES & TOOLS (Seamless Lime & Electric Blue Ambient Lighting) */}
      <section
        id="technologies"
        aria-labelledby="technologies-heading"
        className="relative scroll-mt-20 py-24 lg:py-32"
      >
        {/* Feathered Lime & Electric Blue Atmospheric Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-20 inset-x-0"
          style={{
            background:
              'radial-gradient(58% 42% at 84% 20%, rgba(200, 255, 22, 0.12), transparent 72%), radial-gradient(60% 44% at 14% 78%, rgba(40, 123, 255, 0.18), transparent 74%)',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8FF16] text-[#050912] shadow-[0_12px_30px_-6px_rgba(200,255,22,0.55)]">
                <Terminal className="h-6 w-6" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#C8FF16] uppercase">
                05 · Technologies &amp; Tools
              </p>
              <h2
                id="technologies-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
              >
                {interests.toolsTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#AAB5C7] sm:text-base">
                {interests.toolsIntro}
              </p>
            </div>
            <p className="text-xs font-medium text-[#39D9FF]">
              Honest learning stages — no arbitrary percentages
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {interests.toolGroups.map((group, groupIndex) => {
              const isPrimaryBlue = groupIndex % 2 === 0;
              return (
                <div
                  key={group.group}
                  className={`glow-card ${
                    isPrimaryBlue ? 'glow-card-blue' : 'glow-card-lime'
                  } rounded-3xl p-6 sm:p-8`}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
                    <h3
                      className={`text-xs font-bold tracking-[0.14em] uppercase ${
                        isPrimaryBlue ? 'text-[#39D9FF]' : 'text-[#C8FF16]'
                      }`}
                    >
                      {group.group}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectInterest(isPrimaryBlue ? 'technology' : 'ai')
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#AAB5C7] transition-colors hover:text-[#F7F9FF] whitespace-nowrap shrink-0"
                    >
                      <span>View full list</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  <ul className="divide-y divide-white/[0.08]">
                    {group.items.map((tool) => (
                      <li
                        key={tool.name}
                        className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-base font-bold text-[#F7F9FF]">
                            {tool.name}
                          </p>
                          {tool.note && (
                            <p className="mt-0.5 text-xs text-[#AAB5C7]">
                              {tool.note}
                            </p>
                          )}
                        </div>

                        <span
                          className={`text-xs font-bold whitespace-nowrap shrink-0 ${
                            tool.level === 'Building with'
                              ? 'text-[#C8FF16]'
                              : tool.level === 'Comfortable using'
                                ? 'text-[#39D9FF]'
                                : tool.level === 'Exploring'
                                  ? 'text-[#9875FF]'
                                  : 'text-[#16D6A0]'
                          }`}
                        >
                          {tool.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Interest Explorer Glassmorphism Modal */}
      <AnimatePresence>
        {activePillar && (
          <InterestDetailModal
            pillars={interests.pillars}
            activePillar={activePillar}
            onSelectPillar={(id) => onSelectInterest(id)}
            onClose={() => onSelectInterest(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
