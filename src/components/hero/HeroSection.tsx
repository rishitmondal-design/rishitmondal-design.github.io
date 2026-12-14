import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  GraduationCap,
  Sparkles,
  Target,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileContent } from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { HeroSculptureStage } from '../3d/HeroSculptureStage';

interface HeroSectionProps {
  profile: ProfileContent;
  onSelectInterest: (id: string) => void;
}

interface HeroInterestItem {
  id: 'ai' | 'creation' | 'technology' | 'learning';
  title: string;
  description: string;
  accentHex: string;
  borderRgba: string;
  glowBg: string;
  iconBg: string;
  iconColor: string;
  Icon: typeof Brain;
}

const HERO_INTEREST_CARDS: HeroInterestItem[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring AI tools, models and real-world applications.',
    accentHex: '#C8FF16',
    borderRgba: 'rgba(200, 255, 22, 0.34)',
    glowBg:
      'radial-gradient(240px 130px at 14% 0%, rgba(200, 255, 22, 0.16) 0%, rgba(22, 214, 160, 0.06) 45%, transparent 76%)',
    iconBg: 'rgba(200, 255, 22, 0.12)',
    iconColor: '#C8FF16',
    Icon: Brain,
  },
  {
    id: 'creation',
    title: 'Digital Creation',
    description: 'Turning ideas into digital experiences and products.',
    accentHex: '#39D9FF',
    borderRgba: 'rgba(57, 217, 255, 0.36)',
    glowBg:
      'radial-gradient(240px 130px at 14% 0%, rgba(57, 217, 255, 0.18) 0%, rgba(40, 123, 255, 0.06) 45%, transparent 76%)',
    iconBg: 'rgba(57, 217, 255, 0.12)',
    iconColor: '#39D9FF',
    Icon: Sparkles,
  },
  {
    id: 'technology',
    title: 'Technology',
    description: 'Learning modern tools and staying curious always.',
    accentHex: '#9875FF',
    borderRgba: 'rgba(152, 117, 255, 0.36)',
    glowBg:
      'radial-gradient(240px 130px at 14% 0%, rgba(152, 117, 255, 0.2) 0%, rgba(40, 123, 255, 0.06) 45%, transparent 76%)',
    iconBg: 'rgba(152, 117, 255, 0.14)',
    iconColor: '#A98BFF',
    Icon: Cpu,
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    description: 'Balancing academics with exploration and growth.',
    accentHex: '#C8FF16',
    borderRgba: 'rgba(200, 255, 22, 0.32)',
    glowBg:
      'radial-gradient(240px 130px at 86% 0%, rgba(200, 255, 22, 0.17) 0%, rgba(22, 214, 160, 0.07) 45%, transparent 76%)',
    iconBg: 'rgba(200, 255, 22, 0.12)',
    iconColor: '#C8FF16',
    Icon: Target,
  },
];

export function HeroSection({ profile, onSelectInterest }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between pt-24 pb-14 sm:pt-28 lg:pt-24 lg:pb-16"
    >
      {/* Subtle Emerald-Lime Grid Tint strictly within the upper Hero lighting zone (fades smoothly into the continuous root grid) */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 opacity-85"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 68% at 58% 36%, rgba(0,0,0,0.92) 24%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 68% at 58% 36%, rgba(0,0,0,0.92) 24%, transparent 78%)',
        }}
      />

      {/* Sweeping Emerald-Lime Diagonal Beam, Cyan Studio Lighting & Feathered Lower Transition Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-32"
      >
        {/* Diagonal emerald-lime volumetric slash behind sculpture */}
        <div
          className="absolute top-[-12%] right-[4%] h-[680px] w-[760px] rounded-full opacity-90 blur-[72px]"
          style={{
            background:
              'radial-gradient(ellipse at 54% 46%, rgba(164, 255, 36, 0.34) 0%, rgba(36, 214, 96, 0.20) 34%, rgba(12, 118, 66, 0.08) 58%, transparent 76%)',
            transform: 'rotate(-28deg)',
          }}
        />
        {/* Electric cyan-blue right framing light */}
        <div
          className="absolute top-[12%] right-[-8%] h-[540px] w-[540px] rounded-full opacity-85 blur-[82px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(45, 198, 255, 0.28) 0%, rgba(28, 108, 255, 0.16) 45%, transparent 74%)',
          }}
        />
        {/* Soft emerald-to-cyan floor reflection bridging naturally into the About section */}
        <div
          className="absolute inset-x-[6%] bottom-[6%] h-[360px] rounded-full opacity-80 blur-[88px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 32% 45%, rgba(22, 214, 160, 0.12) 0%, rgba(57, 217, 255, 0.11) 46%, rgba(40, 123, 255, 0.08) 72%, transparent 88%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10">
        {/* Top Two-Column Hero Stage */}
        <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT COLUMN — Headline, Bio, Action Buttons & Editorial Statements */}
          <div className="lg:col-span-5 xl:col-span-5">
            {/* Identity Badge */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-black/55 px-4 py-1.5 text-[11px] font-semibold tracking-[0.11em] uppercase backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#C8FF16] shadow-[0_0_10px_rgba(200,255,22,0.85)]"
              />
              <span className="text-[#C8FF16]">AI ENTHUSIAST</span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span className="text-[#F7F9FF]">CLASS 12 STUDENT</span>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-display text-[clamp(2.9rem,5.4vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F7F9FF]"
            >
              Curiosity
              <span className="block">
                into <span className="text-[#C8FF16]">creation.</span>
              </span>
            </motion.h1>

            {/* Personal Introduction Paragraph */}
            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-[445px] text-[15px] leading-[1.68] text-[#B7C3D3] sm:text-[16px]"
            >
              I&apos;m{' '}
              <span className="font-medium text-[#C8FF16]">{profile.fullName}</span>{' '}
              — a Class 12 student preparing for JEE 2027 with a passion for{' '}
              <span className="font-medium text-[#C8FF16]">AI, technology</span>, and
              building digital experiences that make an impact.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#about"
                className="btn-lime inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-[14px] font-bold tracking-tight whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/18 bg-white/[0.025] px-7 py-3 text-[14px] font-semibold text-[#F7F9FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8FF16]/55 hover:bg-white/[0.06] whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#AAB5C7] transition-colors"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Two Stepped Editorial Micro-Statements */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 max-w-[265px] space-y-5"
            >
              <a href="#projects" className="group block">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-medium leading-snug text-[#F7F9FF] transition-colors group-hover:text-[#C8FF16]">
                      Building the future
                    </p>
                    <p className="text-[12.5px] leading-snug text-[#8C99AA]">
                      one project at a time
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E3ECF7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF16]"
                    aria-hidden="true"
                  />
                </div>
                <svg
                  viewBox="0 0 265 14"
                  className="mt-2.5 h-3.5 w-full overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 12 H152 L172 2 H265"
                    stroke="#C8FF16"
                    strokeOpacity="0.72"
                    strokeWidth="1.2"
                  />
                </svg>
              </a>

              <a href="#journey" className="group block">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-medium leading-snug text-[#F7F9FF] transition-colors group-hover:text-[#C8FF16]">
                      Always learning
                    </p>
                    <p className="text-[12.5px] leading-snug text-[#8C99AA]">
                      always evolving
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E3ECF7] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#C8FF16]"
                    aria-hidden="true"
                  />
                </div>
                <svg
                  viewBox="0 0 265 14"
                  className="mt-2.5 h-3.5 w-full overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 12 H152 L172 2 H265"
                    stroke="#C8FF16"
                    strokeOpacity="0.4"
                    strokeWidth="1.1"
                  />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — Monumental Animated 3D Glass-and-Chrome R + Floating Identity Panels */}
          <div className="relative lg:col-span-7 xl:col-span-7">
            <div className="relative mx-auto flex min-h-[340px] w-full max-w-[680px] items-center justify-center sm:min-h-[440px] lg:min-h-[540px]">
              {/* Photorealistic 3D Interactive Glass & Dark Chrome R Sculpture */}
              <div className="relative h-[340px] w-full sm:h-[440px] lg:h-[540px]">
                <HeroSculptureStage />
              </div>

              {/* Three Floating Translucent Identity Panels (Desktop Floating Positions) */}
              {/* Panel 1: JEE 2027 Aspirant (Upper Left) */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hero-float-panel animate-hero-float hidden lg:flex absolute top-[7%] left-[2%] xl:left-[3%] z-20 items-center gap-3.5 rounded-2xl px-4 py-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#2EE58B]/30 bg-[#16D6A0]/12 text-[#3FF28D]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13.5px] font-semibold leading-tight text-[#F7F9FF]">
                    JEE 2027
                  </p>
                  <p className="mt-0.5 text-[12px] leading-tight text-[#95A3B6]">
                    Aspirant
                  </p>
                </div>
              </motion.div>

              {/* Panel 2: AI Enthusiast (Mid Left) */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="hero-float-panel animate-hero-float-delayed hidden lg:flex absolute top-[49%] -left-[3%] xl:-left-[1%] z-20 max-w-[205px] items-start gap-3 rounded-2xl px-4 py-3.5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#39D9FF]/30 bg-[#39D9FF]/12 text-[#39D9FF]">
                  <Brain className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13.5px] font-semibold leading-tight text-[#F7F9FF]">
                    AI Enthusiast
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#95A3B6]">
                    Exploring AI tools &amp; applications
                  </p>
                </div>
              </motion.div>

              {/* Panel 3: Digital Creator (Lower Right) */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="hero-float-panel animate-hero-float-slow hidden lg:flex absolute right-[0%] bottom-[16%] xl:right-[2%] z-20 max-w-[205px] items-start gap-3 rounded-2xl px-4 py-3.5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#16D6A0]/30 bg-[#16D6A0]/12 text-[#2EE59D]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13.5px] font-semibold leading-tight text-[#F7F9FF]">
                    Digital Creator
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#95A3B6]">
                    Building projects with purpose
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Clean Mobile / Tablet Responsive Stack for the 3 Identity Panels (zero overlap) */}
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
              <div className="hero-float-panel flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#2EE58B]/30 bg-[#16D6A0]/12 text-[#3FF28D]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13px] font-semibold text-[#F7F9FF]">
                    JEE 2027
                  </p>
                  <p className="text-[11.5px] text-[#95A3B6]">Aspirant</p>
                </div>
              </div>

              <div className="hero-float-panel flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#39D9FF]/30 bg-[#39D9FF]/12 text-[#39D9FF]">
                  <Brain className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13px] font-semibold text-[#F7F9FF]">
                    AI Enthusiast
                  </p>
                  <p className="text-[11.5px] text-[#95A3B6]">
                    AI tools &amp; applications
                  </p>
                </div>
              </div>

              <div className="hero-float-panel flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#16D6A0]/30 bg-[#16D6A0]/12 text-[#2EE59D]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13px] font-semibold text-[#F7F9FF]">
                    Digital Creator
                  </p>
                  <p className="text-[11.5px] text-[#95A3B6]">
                    Building with purpose
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW — Four Interactive Colour-Coded Interest Cards */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4"
        >
          {HERO_INTEREST_CARDS.map((card) => {
            const Icon = card.Icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectInterest(card.id)}
                aria-haspopup="dialog"
                aria-label={`Explore ${card.title} tools, platforms, and learning areas`}
                className="hero-interest-card group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-left"
                style={{
                  border: `1px solid ${card.borderRgba}`,
                  backgroundImage: card.glowBg,
                }}
              >
                {/* Luminous top highlight edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 h-px opacity-80"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${card.accentHex} 45%, transparent 100%)`,
                  }}
                />

                <div className="flex items-start gap-3.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105"
                    style={{
                      backgroundColor: card.iconBg,
                      borderColor: card.borderRgba,
                      color: card.iconColor,
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 pr-2">
                    <h2 className="font-display text-[15px] font-semibold leading-snug text-[#F7F9FF]">
                      {card.title}
                    </h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#98A6B8]">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                  <span
                    className="font-mono-tabular text-[10.5px] font-semibold tracking-[0.12em] uppercase opacity-80 transition-opacity group-hover:opacity-100"
                    style={{ color: card.iconColor }}
                  >
                    Explore tools
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: card.iconColor }}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Subtle Vertical Right-Edge Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll down to About section"
        className="hidden xl:flex absolute right-5 top-[44%] z-20 -translate-y-1/2 flex-col items-center gap-2.5 text-[#C8FF16]/80 transition-colors hover:text-[#C8FF16]"
      >
        <span
          aria-hidden="true"
          className="h-[2.5px] w-3 rounded-full bg-[#C8FF16] shadow-[0_0_8px_rgba(200,255,22,0.9)]"
        />
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/18" />
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/10" />
        <span className="mt-1.5 text-[10px] font-semibold tracking-[0.26em] uppercase [writing-mode:vertical-rl]">
          SCROLL
        </span>
      </a>
    </section>
  );
}
