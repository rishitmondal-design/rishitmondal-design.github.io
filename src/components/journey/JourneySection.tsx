import { Flag } from 'lucide-react';
import { motion } from 'motion/react';
import { JourneyContent } from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface JourneySectionProps {
  journey: JourneyContent;
}

const MILESTONE_THEMES = [
  {
    cardClass: 'glow-card-orange',
    phaseColor: 'text-[#FF9B45]',
    dotBg: 'bg-[#FF9B45]',
  },
  {
    cardClass: 'glow-card-violet',
    phaseColor: 'text-[#9875FF]',
    dotBg: 'bg-[#9875FF]',
  },
  {
    cardClass: 'glow-card-cyan',
    phaseColor: 'text-[#39D9FF]',
    dotBg: 'bg-[#39D9FF]',
  },
  {
    cardClass: 'glow-card-emerald',
    phaseColor: 'text-[#16D6A0]',
    dotBg: 'bg-[#16D6A0]',
  },
];

export function JourneySection({ journey }: JourneySectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative scroll-mt-20 py-24 lg:py-32"
    >
      {/* Feathered Warm Orange & Violet Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-20 inset-x-0"
        style={{
          background:
            'radial-gradient(58% 44% at 14% 24%, rgba(255, 155, 69, 0.16), transparent 72%), radial-gradient(58% 44% at 86% 76%, rgba(152, 117, 255, 0.18), transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF9B45] text-[#050912] shadow-[0_12px_30px_-6px_rgba(255,155,69,0.6)]">
              <Flag className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#FF9B45] uppercase">
              06 · The Journey
            </p>
            <h2
              id="journey-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
            >
              {journey.sectionTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#AAB5C7] sm:text-base">
              {journey.subtitle}
            </p>
          </div>

          {/* Right Vertical Luminous Timeline */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-7 pl-7 sm:pl-10">
              {/* Orange-to-Violet-to-Emerald Glowing Spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[7px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#FF9B45] via-[#9875FF] to-[#16D6A0]"
              />

              {journey.milestones.map((milestone, index) => {
                const theme = MILESTONE_THEMES[index % MILESTONE_THEMES.length];
                return (
                  <motion.li
                    key={milestone.id}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.48,
                      delay: Math.min(index * 0.08, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] sm:-left-[37px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-white/30 bg-[#050912]"
                    >
                      <span className={`h-2 w-2 rounded-full ${theme.dotBg}`} />
                    </span>

                    <div className={`glow-card ${theme.cardClass} rounded-3xl p-6 sm:p-7`}>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        <span
                          className={`font-mono-tabular font-bold ${theme.phaseColor}`}
                        >
                          {milestone.phase}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="font-medium text-[#AAB5C7]">
                          {milestone.tag}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#F7F9FF] sm:text-2xl">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#AAB5C7] sm:text-base">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
