import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MapPin,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import ErrorBoundary from './ErrorBoundary';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

function Static3DFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="h-64 w-64 rounded-full border border-cyan-400/25 bg-gradient-to-br from-blue-500/15 via-transparent to-violet-500/15 blur-[1px] sm:h-80 sm:w-80" />
      <div className="absolute h-48 w-48 rotate-45 rounded-3xl border border-blue-400/30 bg-blue-500/[0.05] sm:h-60 sm:w-60" />
      <div className="absolute h-32 w-32 rounded-full border border-violet-400/30 bg-cyan-400/[0.06]" />
    </div>
  );
}

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (gl) {
        setCanRender3D(true);
      }
    } catch {
      setCanRender3D(false);
    }
  }, []);

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Anuj_Nishad_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      onOpenResume();
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14"
    >
      {/* Interactive 3D backdrop layer */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75 lg:left-[38%] lg:opacity-95">
        {canRender3D ? (
          <ErrorBoundary fallback={<Static3DFallback />}>
            <Suspense fallback={<Static3DFallback />}>
              <HeroScene3D />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <Static3DFallback />
        )}
      </div>

      {/* Subtle radial readability vignette over left side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#08090D] via-[#08090D]/80 to-transparent lg:via-[#08090D]/55"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              {personalInfo.collegeShort} · {personalInfo.academicYear} B.Tech IT
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              {personalInfo.country}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.1rem] xl:leading-[1.08]">
            {personalInfo.heroHeading}
          </h1>

          <p className="mt-4 font-display text-xl font-medium tracking-tight text-gradient sm:text-2xl lg:text-3xl">
            {personalInfo.tagline}
          </p>

          {/* Animated technical role switcher */}
          <div className="mt-4 flex h-8 items-center gap-2 font-mono text-sm text-cyan-300 sm:text-base">
            <span className="text-slate-500">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={personalInfo.roles[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32 }}
              >
                {personalInfo.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="inline-block h-4 w-[2px] animate-pulse bg-cyan-400" aria-hidden="true" />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
            {personalInfo.heroDescription}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn-primary">
              Explore My Work
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button type="button" onClick={handleResumeClick} className="btn-secondary">
              <Download className="h-4 w-4 text-cyan-300" />
              Download Resume
            </button>

            <a href="#contact" className="btn-secondary">
              <Mail className="h-4 w-4 text-blue-300" />
              Contact Me
            </a>
          </div>

          {/* Direct GitHub link & quick info */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6 text-sm text-slate-400">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-cyan-300"
            >
              <Github className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span>github.com/{personalInfo.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <a
              href={`mailto:${personalInfo.email}`}
              className="transition-colors hover:text-cyan-300"
            >
              {personalInfo.email}
            </a>
          </div>
        </motion.div>

        {/* Right Profile Photograph Card floating alongside 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="glass-card group relative w-full max-w-[340px] rounded-3xl border border-blue-500/25 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)] animate-float-slow">
            <div className="absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-blue-500/35 via-cyan-400/20 to-violet-500/30 opacity-65 blur-lg transition-opacity duration-500 group-hover:opacity-95" />

            <div className="relative flex justify-center rounded-2xl border border-white/[0.07] bg-[#0B0D16]/75 p-4 backdrop-blur-md">
              <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-full border-2 border-blue-400/50 bg-[#10121A] shadow-[0_0_32px_-6px_rgba(59,130,246,0.55)] ring-4 ring-blue-500/10 transition-all duration-500 group-hover:border-cyan-300/70 group-hover:shadow-[0_0_40px_-4px_rgba(34,211,238,0.5)]">
                {personalInfo.profileImageUrl ? (
                  <img
                    src={personalInfo.profileImageUrl}
                    alt={`${personalInfo.name} — B.Tech IT Student at IIIT Allahabad`}
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-500/10 via-[#10121A] to-violet-500/10 p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-violet-500/20 shadow-glow-cyan">
                      <UserRound className="h-10 w-10 text-cyan-300" />
                    </div>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Profile Photo Placeholder
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-slate-100">{personalInfo.name}</p>
                <p className="text-slate-400">B.Tech IT · {personalInfo.collegeShort}</p>
              </div>
              <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                {personalInfo.githubUsername}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Smooth scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-slate-400 transition-colors hover:text-cyan-300 sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}
