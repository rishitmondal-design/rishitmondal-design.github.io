import { useEffect, useMemo, useState } from 'react';
import {
  getValidatedCmsProjects,
  getValidatedInterests,
  getValidatedJourney,
  getValidatedProfile,
} from './lib/contentValidation';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { InterestsSection } from './components/interests/InterestsSection';
import { JourneySection } from './components/journey/JourneySection';
import { ContactSection } from './components/contact/ContactSection';

const SECTION_IDS = ['home', 'about', 'projects', 'interests', 'journey', 'contact'];

export default function App() {
  const profile = useMemo(() => getValidatedProfile(), []);
  const cmsProjects = useMemo(() => getValidatedCmsProjects(), []);
  const interests = useMemo(() => getValidatedInterests(), []);
  const journey = useMemo(() => getValidatedJourney(), []);

  const activeSection = useActiveSection(SECTION_IDS);
  const [activeInterestId, setActiveInterestId] = useState<string | null>(null);

  // Sync document metadata & canonical URL cleanly with CMS profile SEO config
  useEffect(() => {
    if (profile.seo.title) {
      document.title = profile.seo.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && profile.seo.description) {
      metaDesc.setAttribute('content', profile.seo.description);
    }

    // Only override canonical dynamically when running on an actual public production host (not localhost/preview)
    const host = window.location.hostname;
    const isLocalOrPreview =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.includes('ais-dev-') ||
      host.includes('ais-pre-');

    const canonicalHref = isLocalOrPreview
      ? profile.seo.canonicalUrl
      : `${window.location.origin}${window.location.pathname}`;

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl && canonicalHref) {
      canonicalEl.setAttribute('href', canonicalHref);
    }
  }, [profile]);

  return (
    <div className="portfolio-canvas relative min-h-screen overflow-x-clip text-[#F7F9FF]">
      {/* Single unbroken architectural grid across all sections for seamless scroll continuity */}
      <div
        aria-hidden="true"
        className="portfolio-grid-layer pointer-events-none absolute inset-0"
      />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        brandMark={profile.brandMark}
        activeSection={activeSection}
        githubUrl={profile.social.github}
        linkedinUrl={profile.social.linkedin}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection
          profile={profile}
          onSelectInterest={setActiveInterestId}
        />
        <AboutSection profile={profile} />
        <ProjectsSection
          githubUsername={profile.githubUsername}
          githubProfileUrl={profile.social.github}
          cmsProjects={cmsProjects}
        />
        <InterestsSection
          interests={interests}
          activeInterestId={activeInterestId}
          onSelectInterest={setActiveInterestId}
        />
        <JourneySection journey={journey} />
        <ContactSection profile={profile} />
      </main>
    </div>
  );
}
