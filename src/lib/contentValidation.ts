import rawProfile from '../content/profile.json';
import rawProjects from '../content/projects.json';
import rawInterests from '../content/interests.json';
import rawJourney from '../content/journey.json';

export interface MetadataFact {
  label: string;
  value: string;
}

export interface ProfileContent {
  fullName: string;
  brandMark: string;
  roleLine: string;
  heroLabel: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroIntro: string;
  aboutTitle: string;
  bioParagraphs: string[];
  philosophy: string;
  photo: string;
  photoAlt: string;
  metadataFacts: MetadataFact[];
  githubUsername: string;
  social: {
    github: string;
    linkedin: string;
    publicEmail: string;
  };
  contactHeading: string;
  contactDescription: string;
  finaleStatement: string;
  footerTagline: string;
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
}

export interface CmsProjectEntry {
  id: string;
  repoName?: string;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  description: string;
  overview?: string;
  problem?: string;
  designApproach?: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  coverImage: string;
}

export type InterestToolIconKey =
  | 'message'
  | 'sparkles'
  | 'brain'
  | 'cpu'
  | 'wand'
  | 'zap'
  | 'globe'
  | 'code'
  | 'terminal'
  | 'book'
  | 'figma'
  | 'palette'
  | 'layers'
  | 'rocket'
  | 'git'
  | 'cloud'
  | 'atom'
  | 'layout'
  | 'wind'
  | 'server'
  | 'box'
  | 'database'
  | 'compass'
  | 'sigma'
  | 'graduation';

export interface InterestToolItem {
  name: string;
  group: string;
  stage: string;
  description: string;
  icon?: InterestToolIconKey;
}

export interface CuriosityPillar {
  id: string;
  index: string;
  title: string;
  shortTitle?: string;
  focusArea: string;
  summary: string;
  items: InterestToolItem[];
}

export interface ToolItem {
  name: string;
  level: 'Learning' | 'Exploring' | 'Building with' | 'Comfortable using';
  note: string;
}

export interface ToolGroup {
  group: string;
  items: ToolItem[];
}

export interface InterestsContent {
  sectionTitle: string;
  pillars: CuriosityPillar[];
  toolsTitle: string;
  toolsIntro: string;
  toolGroups: ToolGroup[];
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  tag: string;
  description: string;
}

export interface JourneyContent {
  sectionTitle: string;
  subtitle: string;
  milestones: JourneyMilestone[];
}

export function isSafeHttpUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeAssetUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return !/[<>"'`]/.test(trimmed);
  }
  return isSafeHttpUrl(trimmed);
}

export function isValidEmail(email: string | null | undefined): boolean {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function cleanText(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val.trim() : fallback;
}

export function getValidatedProfile(): ProfileContent {
  const p = rawProfile as Partial<ProfileContent>;
  return {
    fullName: cleanText(p.fullName, 'Rishit Mondal'),
    brandMark: cleanText(p.brandMark, 'RISHIT.'),
    roleLine: cleanText(
      p.roleLine,
      'Class 12 Student · JEE 2027 Aspirant · AI Enthusiast · Digital Creator',
    ),
    heroLabel: cleanText(p.heroLabel, 'Independently exploring technology'),
    heroHeadlineLine1: cleanText(p.heroHeadlineLine1, 'Curiosity'),
    heroHeadlineLine2: cleanText(p.heroHeadlineLine2, 'into creation.'),
    heroIntro: cleanText(p.heroIntro),
    aboutTitle: cleanText(p.aboutTitle, 'Beyond the pixels.'),
    bioParagraphs: Array.isArray(p.bioParagraphs)
      ? p.bioParagraphs.map((s) => cleanText(s)).filter(Boolean)
      : [],
    philosophy: cleanText(p.philosophy),
    photo: isSafeAssetUrl(p.photo) ? cleanText(p.photo) : '',
    photoAlt: cleanText(p.photoAlt, 'Rishit Mondal'),
    metadataFacts: Array.isArray(p.metadataFacts)
      ? p.metadataFacts
          .filter((f) => f && cleanText(f.label) && cleanText(f.value))
          .map((f) => ({ label: cleanText(f.label), value: cleanText(f.value) }))
      : [],
    githubUsername: cleanText(p.githubUsername, 'rishitmondal-design'),
    social: {
      github: isSafeHttpUrl(p.social?.github)
        ? cleanText(p.social?.github)
        : 'https://github.com/rishitmondal-design',
      linkedin: isSafeHttpUrl(p.social?.linkedin)
        ? cleanText(p.social?.linkedin)
        : 'https://www.linkedin.com/in/rishit-mondal-b349a73a9/',
      publicEmail: isValidEmail(p.social?.publicEmail)
        ? cleanText(p.social?.publicEmail)
        : '',
    },
    contactHeading: cleanText(p.contactHeading, 'Something on your mind?'),
    contactDescription: cleanText(p.contactDescription),
    finaleStatement: cleanText(p.finaleStatement),
    footerTagline: cleanText(
      p.footerTagline,
      'Designed with curiosity. Built with purpose.',
    ),
    seo: {
      title: cleanText(
        p.seo?.title,
        'Rishit Mondal | Personal Portfolio — AI Enthusiast & Digital Creator',
      ),
      description: cleanText(p.seo?.description),
      canonicalUrl: isSafeHttpUrl(p.seo?.canonicalUrl)
        ? cleanText(p.seo?.canonicalUrl)
        : 'https://rishitmondal-design.github.io/',
    },
  };
}

export function getValidatedCmsProjects(): CmsProjectEntry[] {
  const items = Array.isArray(rawProjects?.items) ? rawProjects.items : [];
  return items
    .map((item): CmsProjectEntry | null => {
      const title = cleanText(item.title);
      const description = cleanText(item.description);
      if (!title || !description) return null;

      return {
        id: cleanText(item.id, title.toLowerCase().replace(/\s+/g, '-')),
        repoName: cleanText(item.repoName) || undefined,
        title,
        category: cleanText(item.category, 'Digital Project'),
        status: cleanText(item.status, 'Active'),
        featured: Boolean(item.featured),
        description,
        overview: cleanText(item.overview) || undefined,
        problem: cleanText(item.problem) || undefined,
        designApproach: cleanText(item.designApproach) || undefined,
        features: Array.isArray(item.features)
          ? item.features.map((f) => cleanText(f)).filter(Boolean)
          : [],
        technologies: Array.isArray(item.technologies)
          ? item.technologies.map((t) => cleanText(t)).filter(Boolean)
          : [],
        githubUrl: isSafeHttpUrl(item.githubUrl) ? cleanText(item.githubUrl) : '',
        liveDemoUrl: isSafeHttpUrl(item.liveDemoUrl)
          ? cleanText(item.liveDemoUrl)
          : '',
        coverImage: isSafeAssetUrl(item.coverImage)
          ? cleanText(item.coverImage)
          : '',
      };
    })
    .filter((entry): entry is CmsProjectEntry => entry !== null);
}

export function getValidatedInterests(): InterestsContent {
  const data = rawInterests as InterestsContent;
  return {
    sectionTitle: cleanText(data.sectionTitle, 'Things that keep me curious.'),
    pillars: Array.isArray(data.pillars)
      ? data.pillars
          .filter((p) => p && cleanText(p.title) && cleanText(p.summary))
          .map((p, idx) => ({
            id: cleanText(p.id, `interest-${idx + 1}`),
            index: cleanText(p.index, String(idx + 1).padStart(2, '0')),
            title: cleanText(p.title),
            shortTitle: cleanText(p.shortTitle) || cleanText(p.title),
            focusArea: cleanText(p.focusArea),
            summary: cleanText(p.summary),
            items: Array.isArray(p.items)
              ? p.items
                  .filter((item) => item && cleanText(item.name))
                  .map((item) => ({
                    name: cleanText(item.name),
                    group: cleanText(item.group, 'Tools'),
                    stage: cleanText(item.stage, 'Exploring'),
                    description: cleanText(item.description),
                    icon: item.icon,
                  }))
              : [],
          }))
      : [],
    toolsTitle: cleanText(data.toolsTitle, 'Currently exploring.'),
    toolsIntro: cleanText(data.toolsIntro),
    toolGroups: Array.isArray(data.toolGroups)
      ? data.toolGroups.filter(
          (g) => g && cleanText(g.group) && Array.isArray(g.items) && g.items.length > 0,
        )
      : [],
  };
}

export function getValidatedJourney(): JourneyContent {
  const data = rawJourney as JourneyContent;
  return {
    sectionTitle: cleanText(data.sectionTitle, 'Still becoming.'),
    subtitle: cleanText(data.subtitle),
    milestones: Array.isArray(data.milestones)
      ? data.milestones.filter((m) => m && cleanText(m.title) && cleanText(m.description))
      : [],
  };
}
