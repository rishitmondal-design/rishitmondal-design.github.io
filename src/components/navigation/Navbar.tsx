import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  brandMark: string;
  activeSection: string;
  githubUrl: string;
  linkedinUrl: string;
}

/** Custom stylized neon-lime geometric R monogram matching the hero reference */
function LimeBrandRLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-7 w-7 shrink-0"
    >
      {/* Left angled stem */}
      <path d="M5 10.5L10.2 15.6V27H5V10.5Z" fill="#C8FF16" />
      {/* Upper beam, bowl, and sweeping diagonal leg */}
      <path
        d="M5 5H18.4C23.5 5 26.8 7.9 26.8 12.2C26.8 15.6 24.7 18.1 21.4 19.1L27.5 27H21.1L13.5 17.5H17.9C20.2 17.5 21.6 16.2 21.6 14.1C21.6 12 20.2 10.6 17.9 10.6H10.4L5 5Z"
        fill="#C8FF16"
      />
    </svg>
  );
}

export function Navbar({
  brandMark,
  activeSection,
  githubUrl,
  linkedinUrl,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.1] bg-[#04070B]/88 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)]'
          : 'border-b border-white/[0.06] bg-[#04070B]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[74px]">
        {/* LEFT: Custom Lime-Green R Logo + RISHIT. */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-base font-bold tracking-[0.06em] text-[#F7F9FF] transition-opacity hover:opacity-90"
          aria-label="Rishit Mondal — Back to top"
        >
          <LimeBrandRLogo />
          <span>{brandMark}</span>
        </a>

        {/* CENTRE: Home, About, Projects, Interests, Journey, Contact */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C8FF16]'
                    : 'text-[#C5CEDB] hover:text-[#F7F9FF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'nav-active-underline'}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C8FF16] shadow-[0_0_12px_rgba(200,255,22,0.85)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: GitHub Icon + LinkedIn Icon + Bright Lime "Let's Connect ↗" */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rishit Mondal on GitHub"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F7F9FF] transition-colors hover:border-[#C8FF16]/50 hover:text-[#C8FF16]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rishit Mondal on LinkedIn"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#39D9FF]/25 bg-[#39D9FF]/[0.07] text-[#39D9FF] transition-colors hover:border-[#39D9FF]/60 hover:bg-[#39D9FF]/15"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="btn-lime hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold tracking-wide whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#F7F9FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 bg-[#05090E]/98 px-6 pb-6 pt-3 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#C8FF16]/12 text-[#C8FF16] border border-[#C8FF16]/30'
                          : 'text-[#C5CEDB] hover:bg-white/[0.04] hover:text-[#F7F9FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-5 rounded-full bg-[#C8FF16]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center gap-3 pt-4 border-t border-white/10">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishit Mondal on GitHub"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F7F9FF]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishit Mondal on LinkedIn"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#39D9FF]/30 bg-[#39D9FF]/10 text-[#39D9FF]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="btn-lime flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
