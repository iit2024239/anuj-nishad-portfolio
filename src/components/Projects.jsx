import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { personalInfo, projects } from '../data/portfolio';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  const [linkNotice, setLinkNotice] = useState(null);

  const handleLinkClick = (project, kind) => {
    const url = kind === 'github' ? project.githubUrl : project.demoUrl;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setLinkNotice({
      projectTitle: project.title,
      kind: kind === 'github' ? 'GitHub Repository' : 'Live Demo',
    });
  };

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Selected work in{' '}
            <span className="text-gradient">ML &amp; engineering.</span>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Featured streaming healthcare machine learning and interactive full-stack web
            engineering work.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-8">
          {projects.map((project, idx) => {
            const isPrimary = Boolean(project.featured);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className={`glass-card-hover group relative grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12 ${
                  isPrimary
                    ? 'border-blue-500/35 shadow-[0_24px_70px_-25px_rgba(37,99,235,0.45)] ring-1 ring-cyan-400/15'
                    : ''
                }`}
              >
                {isPrimary && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 blur-md"
                  />
                )}

                {/* Visual Preview */}
                <div
                  className={`relative border-b border-white/[0.07] lg:border-b-0 ${
                    isPrimary
                      ? 'min-h-[300px] lg:col-span-6 lg:min-h-[410px]'
                      : 'min-h-[260px] lg:col-span-5 lg:min-h-[330px]'
                  } ${idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'}`}
                >
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.015]">
                    <ProjectVisual type={project.visualType} />
                  </div>
                </div>

                {/* Project Details */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isPrimary ? 'lg:col-span-6 lg:p-9' : 'lg:col-span-7'
                  } ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                        0{idx + 1} · {project.category}
                      </span>
                      {isPrimary && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-200">
                          <Sparkles className="h-3 w-3 text-cyan-300" />
                          Main Featured Project
                        </span>
                      )}
                    </div>

                    <h3
                      className={`mt-3 font-display font-bold tracking-tight text-white ${
                        isPrimary ? 'text-2xl sm:text-[1.85rem] sm:leading-tight' : 'text-2xl sm:text-[1.65rem]'
                      }`}
                    >
                      {project.title}
                    </h3>

                    {project.fullTitle && project.fullTitle !== project.title && (
                      <p className="mt-1.5 text-sm font-medium text-blue-300/90">
                        {project.fullTitle}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {project.description}
                    </p>

                    {/* Key Features / Highlights */}
                    <div className="mt-5">
                      <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        {isPrimary ? 'Project Highlights' : 'Key Features'}
                      </p>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-300 sm:text-[13px]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                            isPrimary
                              ? 'border-blue-400/20 bg-blue-500/[0.08] text-slate-100'
                              : 'border-white/10 bg-white/[0.04] text-slate-200'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                    <button
                      type="button"
                      onClick={() => handleLinkClick(project, 'github')}
                      className="btn-secondary !py-2.5 !text-xs"
                    >
                      <Github className="h-4 w-4 text-slate-200" />
                      {project.githubUrl ? 'View on GitHub' : 'GitHub (Add URL)'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleLinkClick(project, 'demo')}
                      className="btn-primary !py-2.5 !text-xs"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {project.demoUrl ? 'Live Demo' : 'Live Demo (Add URL)'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Honest Placeholder Link Modal (never fakes working URLs) */}
      <AnimatePresence>
        {linkNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setLinkNotice(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="link-notice-title"
              className="glass-card relative w-full max-w-md rounded-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setLinkNotice(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Info className="h-5 w-5" />
              </div>

              <h3
                id="link-notice-title"
                className="mt-4 font-display text-lg font-semibold text-white"
              >
                {linkNotice.kind} URL Not Added Yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                No placeholder or fabricated URL is used for{' '}
                <span className="font-medium text-white">{linkNotice.projectTitle}</span>. You can
                add the real URL in{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-cyan-300">
                  src/data/portfolio.js
                </code>
                .
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2 !text-xs"
                >
                  <Github className="h-4 w-4" />
                  Visit GitHub Profile
                </a>
                <button
                  type="button"
                  onClick={() => setLinkNotice(null)}
                  className="btn-secondary !py-2 !text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
