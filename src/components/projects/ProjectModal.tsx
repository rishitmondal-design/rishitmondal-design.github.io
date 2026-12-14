import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  fetchSafeRepoReadme,
  formatRelativeDate,
  PortfolioProject,
  SafeMarkdownBlock,
} from '../../lib/github';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectModalProps {
  project: PortfolioProject;
  githubUsername: string;
  onClose: () => void;
}

export function ProjectModal({
  project,
  githubUsername,
  onClose,
}: ProjectModalProps) {
  const reducedMotion = useReducedMotion();
  const [readmeBlocks, setReadmeBlocks] = useState<SafeMarkdownBlock[]>([]);
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!project.repoName) return;
    const controller = new AbortController();
    setReadmeLoading(true);

    fetchSafeRepoReadme(githubUsername, project.repoName, controller.signal)
      .then((blocks) => setReadmeBlocks(blocks))
      .catch(() => setReadmeBlocks([]))
      .finally(() => setReadmeLoading(false));

    return () => controller.abort();
  }, [githubUsername, project.repoName]);

  const updatedLabel = formatRelativeDate(project.pushedAt || project.updatedAt);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050912]/85 p-4 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.article
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="glow-card glow-card-blue relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#091322]"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold">
              <span className="text-[#39D9FF]">{project.category}</span>
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              <span className="text-[#16D6A0]">{project.status}</span>
              {updatedLabel && (
                <>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span className="font-mono-tabular text-[#AAB5C7]">
                    Updated {updatedLabel}
                  </span>
                </>
              )}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#F7F9FF] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#101827] text-[#F7F9FF] transition-colors hover:border-[#39D9FF]/60 hover:text-[#39D9FF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-7">
          {project.coverImage && !imgError && (
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#050912]">
              <img
                src={project.coverImage}
                alt={`${project.title} verified application screenshot`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            <p className="text-base leading-relaxed text-[#F7F9FF]/95">
              {project.overview || project.description}
            </p>

            {project.technologies.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-white/10 py-3 text-xs">
                <span className="font-semibold text-[#C8FF16]">Stack</span>
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                    )}
                    <span className="font-medium text-[#F7F9FF]">{tech}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {(project.problem || project.designApproach) && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {project.problem && (
                <div className="rounded-2xl border border-[#287BFF]/25 bg-[#0E192E]/80 p-5 space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-[#39D9FF] uppercase">
                    Problem Addressed
                  </h4>
                  <p className="text-sm leading-relaxed text-[#AAB5C7]">
                    {project.problem}
                  </p>
                </div>
              )}
              {project.designApproach && (
                <div className="rounded-2xl border border-[#9875FF]/25 bg-[#0E192E]/80 p-5 space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-[#9875FF] uppercase">
                    Design Approach
                  </h4>
                  <p className="text-sm leading-relaxed text-[#AAB5C7]">
                    {project.designApproach}
                  </p>
                </div>
              )}
            </div>
          )}

          {project.features.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold tracking-wider text-[#16D6A0] uppercase">
                Current Scope
              </h4>
              <ul className="space-y-2 text-sm text-[#AAB5C7]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8FF16]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.repoName && (
            <div className="space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#9875FF] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repository Notes (GitHub README)</span>
              </div>

              {readmeLoading ? (
                <div className="space-y-2">
                  <div className="h-3 w-3/4 animate-pulse rounded bg-white/10" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-white/10" />
                </div>
              ) : readmeBlocks.length > 0 ? (
                <div className="space-y-3 rounded-2xl border border-white/10 bg-[#050912]/90 p-5 text-sm text-[#AAB5C7]">
                  {readmeBlocks.map((block, index) => {
                    if (block.type === 'heading') {
                      return (
                        <p
                          key={index}
                          className="font-display text-sm font-bold text-[#F7F9FF]"
                        >
                          {block.text}
                        </p>
                      );
                    }
                    if (block.type === 'list' && block.items) {
                      return (
                        <ul key={index} className="space-y-1.5 pl-4 list-disc">
                          {block.items.slice(0, 6).map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === 'code' && block.text) {
                      return (
                        <pre
                          key={index}
                          className="overflow-x-auto rounded-xl border border-[#287BFF]/25 bg-[#091322] p-3 font-mono-tabular text-xs text-[#39D9FF]"
                        >
                          <code>{block.text.slice(0, 320)}</code>
                        </pre>
                      );
                    }
                    return (
                      <p key={index} className="leading-relaxed">
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-[#AAB5C7]">
                  Full repository source and commit history are available directly on GitHub.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#050912]/90 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-midnight inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#39D9FF]"
                  aria-hidden="true"
                />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-[#AAB5C7] transition-colors hover:text-[#F7F9FF] px-2 py-1"
          >
            Close
          </button>
        </div>
      </motion.article>
    </div>
  );
}
