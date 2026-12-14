import { useState } from 'react';
import { Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileContent } from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import sculptureRender from '../../assets/images/rishit_glass_r_sculpture_1797236218209.jpg';

interface AboutSectionProps {
  profile: ProfileContent;
}

const FACT_ACCENTS = [
  'text-[#39D9FF]',
  'text-[#C8FF16]',
  'text-[#9875FF]',
  'text-[#16D6A0]',
];

export function AboutSection({ profile }: AboutSectionProps) {
  const reducedMotion = useReducedMotion();
  const [photoFailed, setPhotoFailed] = useState(false);

  const hasValidPhoto = Boolean(profile.photo) && !photoFailed;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 py-24 lg:py-32"
    >
      {/* Seamless Emerald-Cyan Transition & Deep Cobalt Ambient Lighting (feathers cleanly to 0% at edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-24 inset-x-0"
        style={{
          background:
            'radial-gradient(64% 38% at 50% 6%, rgba(22, 214, 160, 0.09), rgba(57, 217, 255, 0.06) 44%, transparent 76%), radial-gradient(62% 52% at 14% 40%, rgba(40, 123, 255, 0.18), transparent 72%), radial-gradient(58% 48% at 88% 72%, rgba(57, 217, 255, 0.13), transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Blue-Cyan Luminous Identity Card / Portrait Frame */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glow-card glow-card-blue rounded-3xl p-5 sm:p-6">
              {hasValidPhoto ? (
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#39D9FF]/25 bg-[#071020]">
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt || `${profile.fullName} portrait`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/88 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-lg font-bold text-[#F7F9FF]">
                      {profile.fullName}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#39D9FF]">
                      Class 12 · JEE 2027 Aspirant
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className="group relative flex min-h-[450px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#39D9FF]/25 bg-[#050A14] p-6 sm:min-h-[490px] sm:p-7"
                  style={{
                    backgroundImage:
                      'radial-gradient(280px 220px at 26% 24%, rgba(168,255,36,0.16), transparent 70%), radial-gradient(300px 240px at 78% 48%, rgba(57,217,255,0.20), transparent 70%), radial-gradient(240px 200px at 20% 72%, rgba(152,117,255,0.14), transparent 72%), radial-gradient(300px 220px at 84% 86%, rgba(40,123,255,0.24), transparent 70%)',
                  }}
                >
                  <div className="relative z-10 flex items-center justify-between text-xs">
                    <span className="font-mono-tabular font-semibold text-[#39D9FF]">
                      IDENTITY
                    </span>
                    <span className="font-mono-tabular text-[#AAB5C7]">
                      02 / 07
                    </span>
                  </div>

                  {/* Dominant 3D Optical Glass & Dark Chrome R Sculpture Centerpiece */}
                  <div className="relative z-10 my-auto flex flex-col items-center py-3 text-center">
                    <div className="relative flex w-full max-w-[300px] items-center justify-center sm:max-w-[336px]">
                      {/* Atmospheric Emerald, Cyan & Violet Rim Glow Behind Sculpture */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-full opacity-85 blur-2xl"
                        style={{
                          background:
                            'radial-gradient(55% 42% at 44% 34%, rgba(168, 255, 36, 0.24), transparent 72%), radial-gradient(50% 48% at 72% 54%, rgba(57, 217, 255, 0.22), transparent 74%), radial-gradient(42% 40% at 30% 74%, rgba(152, 117, 255, 0.16), transparent 74%)',
                        }}
                      />

                      <div
                        className={`relative aspect-square w-full ${
                          reducedMotion ? '' : 'animate-sculpture-breathe'
                        }`}
                        style={{
                          maskImage:
                            'radial-gradient(ellipse 74% 72% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0.38) 84%, transparent 99%)',
                          WebkitMaskImage:
                            'radial-gradient(ellipse 74% 72% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0.38) 84%, transparent 99%)',
                        }}
                      >
                        <img
                          src={sculptureRender}
                          alt="Rishit Mondal 3D transparent optical glass and dark chrome letter R sculpture"
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="h-full w-full object-contain drop-shadow-[0_26px_48px_rgba(0,0,0,0.92)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <p className="mt-2 font-display text-xl font-bold tracking-tight text-[#F7F9FF]">
                      {profile.fullName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#39D9FF]">
                      Student · AI Enthusiast · Digital Creator
                    </p>
                  </div>

                  <div className="relative z-10 border-t border-white/10 pt-4 text-center text-xs text-[#AAB5C7]">
                    Learning in public through deliberate digital builds
                  </div>
                </div>
              )}

              {/* Colour-Coded Identity Highlights */}
              {profile.metadataFacts.length > 0 && (
                <dl className="mt-5 grid grid-cols-2 gap-3">
                  {profile.metadataFacts.map((fact, idx) => (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-white/[0.08] bg-[#0B1527]/85 px-3.5 py-3"
                    >
                      <dt
                        className={`text-[11px] font-semibold tracking-wider uppercase ${
                          FACT_ACCENTS[idx % FACT_ACCENTS.length]
                        }`}
                      >
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#F7F9FF]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Vibrant Cyan Philosophy Panel */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pt-2"
          >
            {/* Solid Electric Blue Section Icon Tile (Reference-inspired signature accent) */}
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#287BFF] text-[#F7F9FF] shadow-[0_12px_30px_-6px_rgba(40,123,255,0.65)]">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#39D9FF] uppercase">
              02 · Who I Am
            </p>

            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
            >
              {profile.aboutTitle}
            </h2>

            <p className="mt-3 text-base font-semibold text-[#287BFF] sm:text-lg">
              Class 12 · JEE 2027 Preparation · AI &amp; Digital Creation
            </p>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#AAB5C7] sm:text-[17px]">
              {profile.bioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 ? 'text-[#F7F9FF]/95 text-lg leading-relaxed' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Luminous Cyan Philosophy Panel */}
            {profile.philosophy && (
              <figure className="glow-card glow-card-cyan mt-9 rounded-2xl p-6 sm:p-8">
                <blockquote className="font-display text-xl font-bold leading-snug tracking-tight text-[#F7F9FF] sm:text-2xl">
                  &ldquo;{profile.philosophy}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-xs font-semibold text-[#C8FF16]">
                  — {profile.fullName}
                </figcaption>
              </figure>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
