import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileContent } from '../../lib/contentValidation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { NAV_ITEMS } from '../navigation/Navbar';

interface ContactSectionProps {
  profile: ProfileContent;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative scroll-mt-20 py-24 lg:py-32"
      >
        {/* Feathered Emerald & Lime Atmospheric Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-20 inset-x-0"
          style={{
            background:
              'radial-gradient(60% 44% at 14% 24%, rgba(22, 214, 160, 0.18), transparent 72%), radial-gradient(56% 42% at 86% 74%, rgba(200, 255, 22, 0.12), transparent 74%), radial-gradient(52% 38% at 54% 92%, rgba(40, 123, 255, 0.16), transparent 76%)',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16D6A0] text-[#050912] shadow-[0_12px_30px_-6px_rgba(22,214,160,0.6)]">
                <Send className="h-5 w-5" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#16D6A0] uppercase">
                07 · Connect
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-5xl"
              >
                {profile.contactHeading}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#AAB5C7]">
                {profile.contactDescription}
              </p>
            </motion.div>

            {/* Colourful Verified Social Connection Cards */}
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group glow-card glow-card-cyan flex flex-col justify-between rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#39D9FF]/15 border border-[#39D9FF]/35 text-[#39D9FF]">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#AAB5C7] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39D9FF]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-7">
                  <p className="font-display text-lg font-bold text-[#F7F9FF]">
                    GitHub
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs font-medium text-[#39D9FF]">
                    @{profile.githubUsername}
                  </p>
                </div>
              </a>

              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group glow-card glow-card-violet flex flex-col justify-between rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9875FF]/15 border border-[#9875FF]/35 text-[#9875FF]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#AAB5C7] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9875FF]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-7">
                  <p className="font-display text-lg font-bold text-[#F7F9FF]">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#9875FF]">
                    Connect with {profile.fullName}
                  </p>
                </div>
              </a>

              {profile.social.publicEmail && (
                <a
                  href={`mailto:${profile.social.publicEmail}`}
                  className="group glow-card glow-card-emerald sm:col-span-2 flex items-center justify-between rounded-3xl p-6"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#16D6A0]/15 border border-[#16D6A0]/35 text-[#16D6A0]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#F7F9FF]">
                        Direct Email
                      </p>
                      <p className="truncate font-mono-tabular text-xs font-medium text-[#16D6A0]">
                        {profile.social.publicEmail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#AAB5C7] transition-colors group-hover:text-[#16D6A0]"
                    aria-hidden="true"
                  />
                </a>
              )}
            </motion.div>
          </div>

          {/* Vibrant Emerald-Lime-Blue Finale Showcase Band */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="glow-card glow-card-emerald mt-20 rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20"
            style={{
              backgroundImage:
                'radial-gradient(520px 280px at 14% 20%, rgba(22, 214, 160, 0.28), transparent 70%), radial-gradient(520px 280px at 88% 80%, rgba(40, 123, 255, 0.28), transparent 70%), radial-gradient(360px 200px at 50% 100%, rgba(200, 255, 22, 0.16), transparent 72%)',
            }}
          >
            <img
              src="/favicon.png"
              alt="Rishit Mondal signature metallic R mark"
              width={60}
              height={60}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="mx-auto h-15 w-15 rounded-2xl object-cover ring-2 ring-[#39D9FF]/40 shadow-[0_18px_46px_-8px_rgba(40,123,255,0.65)]"
            />
            <p className="mt-7 font-display text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F9FF]">
              THE JOURNEY{' '}
              <span className="text-[#C8FF16]">CONTINUES.</span>
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm text-[#AAB5C7] sm:text-base">
              {profile.finaleStatement}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Midnight Navy Footer */}
      <footer className="border-t border-[#287BFF]/20 bg-[#04070F] py-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-extrabold tracking-wide text-[#F7F9FF]">
                {profile.fullName.toUpperCase()}
                <span className="text-[#C8FF16]">.</span>
              </p>
              <p className="text-xs text-[#AAB5C7]">{profile.footerTagline}</p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#AAB5C7]"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="transition-colors hover:text-[#F7F9FF]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#39D9FF]"
              >
                GitHub
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#9875FF]"
              >
                LinkedIn
              </a>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              className="btn-lime inline-flex min-h-[40px] items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-bold md:self-auto whitespace-nowrap shrink-0"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#76839A]">
            <p className="font-mono-tabular">
              © {currentYear} {profile.fullName}. All rights reserved.
            </p>
            <p>{profile.roleLine}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
