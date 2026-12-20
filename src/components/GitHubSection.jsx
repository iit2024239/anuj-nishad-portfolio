import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const LANG_COLORS = {
  JavaScript: 'bg-yellow-400',
  TypeScript: 'bg-blue-400',
  Python: 'bg-cyan-400',
  'C++': 'bg-violet-400',
  C: 'bg-slate-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-sky-400',
  Java: 'bg-amber-500',
  Jupyter: 'bg-indigo-400',
  'Jupyter Notebook': 'bg-indigo-400',
};

export default function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchGitHub = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${personalInfo.githubUsername}`, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`,
          { headers: { Accept: 'application/vnd.github+json' } }
        ),
      ]);

      if (!profileRes.ok) {
        if (profileRes.status === 403) {
          throw new Error('GitHub API rate limit reached. Please try again later or visit the profile directly.');
        }
        throw new Error(`Unable to fetch GitHub profile (HTTP ${profileRes.status}).`);
      }

      const profileData = await profileRes.json();
      setProfile(profileData);

      if (reposRes.ok) {
        const reposData = await reposRes.json();
        setRepos(Array.isArray(reposData) ? reposData : []);
      } else {
        setRepos([]);
      }
    } catch (err) {
      setProfile(null);
      setRepos([]);
      setError(
        err.message ||
          'Could not reach the GitHub API right now. Visit the GitHub profile directly to inspect repositories.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHub();
  }, [fetchGitHub]);

  // Real language breakdown computed strictly from fetched public repositories
  const languageSummary = useMemo(() => {
    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        pct: total ? Math.round((count / total) * 100) : 0,
      }));
  }, [repos]);

  const formatDate = (iso) => {
    if (!iso) return '';
    try {
      return new Intl.DateTimeFormat('en-IN', {
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section id="github" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <Github className="h-3.5 w-3.5" />
              GitHub Activity
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Live from{' '}
              <span className="text-gradient">@{personalInfo.githubUsername}</span>
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Real-time public profile and repository data loaded directly from the GitHub REST
              API. No simulated stats or fake contributions.
            </p>
          </div>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 self-start sm:self-auto"
          >
            <Github className="h-4 w-4" />
            Visit GitHub Profile
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="glass-card rounded-3xl p-8">
            <div className="flex animate-pulse flex-col gap-6 md:flex-row md:items-center">
              <div className="h-16 w-16 rounded-2xl bg-white/10" />
              <div className="flex-1 space-y-3">
                <div className="h-5 w-48 rounded bg-white/10" />
                <div className="h-4 w-72 rounded bg-white/5" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-36 animate-pulse rounded-2xl bg-white/[0.04]" />
              ))}
            </div>
          </div>
        )}

        {/* Error / Offline / Rate-limit State */}
        {!loading && error && (
          <div className="glass-card rounded-3xl border-amber-400/20 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Live GitHub data unavailable right now
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{error}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={fetchGitHub}
                  className="btn-secondary !py-2 !text-xs"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry
                </button>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2 !text-xs"
                >
                  Open GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Loaded Profile + Real Repositories */}
        {!loading && profile && (
          <div className="space-y-6">
            {/* Profile Summary Bar */}
            <div className="glass-card flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-7 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={`${profile.login} GitHub avatar`}
                    className="h-16 w-16 rounded-2xl border border-white/15 object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05]">
                    <Github className="h-8 w-8 text-cyan-300" />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {profile.name || profile.login}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300">@{profile.login}</p>
                  {profile.bio && (
                    <p className="mt-1 max-w-md text-sm text-slate-400">{profile.bio}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-slate-400">
                    <BookMarked className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="text-[11px]">Repos</span>
                  </div>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {profile.public_repos ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-slate-400">
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                    <span className="text-[11px]">Followers</span>
                  </div>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {profile.followers ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-slate-400">
                    <Users className="h-3.5 w-3.5 text-violet-400" />
                    <span className="text-[11px]">Following</span>
                  </div>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {profile.following ?? 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Real Language Distribution Bar (only if public repos declare languages) */}
            {languageSummary.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Primary Languages (from latest {repos.length} public repositories)
                  </p>
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-300 hover:underline"
                  >
                    View contribution calendar on GitHub ↗
                  </a>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  {languageSummary.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%` }}
                      title={`${lang.name}: ${lang.pct}%`}
                      className={LANG_COLORS[lang.name] || 'bg-cyan-400'}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-300">
                  {languageSummary.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          LANG_COLORS[lang.name] || 'bg-cyan-400'
                        }`}
                      />
                      {lang.name}{' '}
                      <span className="text-slate-500">({lang.pct}%)</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Repository Showcase */}
            {repos.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card-hover group flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white transition-colors group-hover:text-cyan-300">
                          {repo.name}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {repo.description || 'No description provided on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-[11px] text-slate-400">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                LANG_COLORS[repo.language] || 'bg-cyan-400'
                              }`}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" />
                          {repo.stargazers_count ?? 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" />
                          {repo.forks_count ?? 0}
                        </span>
                      </div>
                      {repo.updated_at && (
                        <span className="font-mono text-[10px] text-slate-500">
                          {formatDate(repo.updated_at)}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8 text-center">
                <p className="text-sm text-slate-300">
                  No public repositories are currently listed on @{personalInfo.githubUsername}.
                </p>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:underline"
                >
                  Open GitHub profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
