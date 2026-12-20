import { Github, Mail, Phone } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06070B]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-violet-500/20 font-display text-sm font-bold text-cyan-300">
                {personalInfo.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  {personalInfo.name}
                </p>
                <p className="text-xs text-slate-400">
                  B.Tech IT Student at {personalInfo.collegeShort}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {personalInfo.tagline} Passionate about software engineering, full-stack
              development, and machine learning.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              Connect
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 text-blue-400" />
                  {personalInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <Github className="h-4 w-4 text-slate-200" />
                  github.com/{personalInfo.githubUsername}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            {personalInfo.collegeShort} · {personalInfo.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
