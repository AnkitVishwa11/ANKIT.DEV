import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ExternalLink,
  GitFork,
  Github as GithubIcon,
  RefreshCw,
  Star,
} from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from '../components/SectionHeading';
import ProfileAvatar from '../components/ProfileAvatar';
import { viewportOnce } from '../animations/variants';

const CACHE_KEY = 'ankit-gh-cache-v1';
const CACHE_TTL = 10 * 60 * 1000;

const languageColors = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  'C++': '#f34b7d',
  Java: '#b07219',
};

export default function GitHub() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ok | error

  const fetchData = async (bypassCache = false) => {
    setStatus('loading');
    try {
      if (!bypassCache) {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.ts < CACHE_TTL) {
            setUser(parsed.user);
            setRepos(parsed.repos);
            setStatus('ok');
            return;
          }
        }
      }

      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${profile.githubUsername}`),
        fetch(
          `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=pushed`
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
      }

      const userData = await userRes.json();
      const reposData = await reposRes.json();

      setUser(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setStatus('ok');

      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ ts: Date.now(), user: userData, repos: reposData })
        );
      } catch {
        // Ignore cache write errors
      }
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const languageBreakdown = useMemo(() => {
    const counts = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
        pct: total ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [repos]);

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="github" className="relative py-24 sm:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            index="07"
            label="Open Source & Code"
            title="Live from GitHub."
            description={`Real-time public repository data pulled directly from github.com/${profile.githubUsername}. No fabricated contribution numbers.`}
          />
          <div className="mb-12 md:mb-16 flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => fetchData(true)}
              aria-label="Refresh GitHub data"
              className="inline-flex items-center gap-1.5 rounded-full border hairline bg-surface/70 px-3.5 py-2 font-mono text-xs text-muted hover:border-accent/50 hover:text-accent transition-colors"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${status === 'loading' ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 font-mono text-xs font-semibold text-bg hover:opacity-90 transition-opacity"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Profile ↗</span>
            </a>
            {profile.social.githubDashboard && (
              <a
                href={profile.social.githubDashboard}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border hairline bg-surface/70 px-3.5 py-2 font-mono text-xs text-muted hover:border-accent/50 hover:text-accent transition-colors"
              >
                <span>Repos ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Loading State */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-44 rounded-2xl border hairline bg-surface/40 animate-pulse p-6"
              />
            ))}
          </div>
        )}

        {/* Graceful Fallback on API limit / offline */}
        {status === 'error' && (
          <div className="glass-card rounded-3xl p-8 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-amber-400" />
            <h3 className="mt-4 font-display text-xl font-bold text-fg">
              Unable to load live GitHub data right now
            </h3>
            <p className="mt-2 mx-auto max-w-md text-sm text-muted">
              GitHub’s public API may be rate-limited or unreachable from your current network. You can still browse all repositories directly on GitHub.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => fetchData(true)}
                className="rounded-full border hairline bg-surface px-5 py-2.5 font-mono text-xs text-fg hover:border-accent/50 hover:text-accent transition-colors"
              >
                Try Again
              </button>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-black"
              >
                <span>Open github.com/{profile.githubUsername}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Loaded State */}
        {status === 'ok' && user && (
          <div className="space-y-8">
            {/* Profile Strip + Language Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4">
                <ProfileAvatar size="md" alt={`${profile.name} profile avatar`} />
                <div>
                  <h3 className="font-display text-xl font-bold text-fg">
                    {user.name || profile.name}
                  </h3>
                  <p className="font-mono text-xs text-accent">@{user.login}</p>
                  {user.bio && (
                    <p className="mt-1 max-w-md text-xs sm:text-sm text-muted">{user.bio}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 font-mono text-xs">
                <div>
                  <div className="text-2xl font-display font-bold text-fg">
                    {user.public_repos}
                  </div>
                  <div className="text-muted uppercase tracking-wider text-[10px]">
                    Public Repos
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold text-fg">
                    {user.followers}
                  </div>
                  <div className="text-muted uppercase tracking-wider text-[10px]">
                    Followers
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold text-fg">
                    {formatDate(user.created_at)}
                  </div>
                  <div className="text-muted uppercase tracking-wider text-[10px]">
                    Joined
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Primary Languages Bar */}
            {languageBreakdown.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3 font-mono text-xs text-muted">
                  <span className="uppercase tracking-wider">Primary Repo Languages</span>
                  <span>Across {repos.length} public repositories</span>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-border/10">
                  {languageBreakdown.map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${lang.pct}%`,
                        background: languageColors[lang.name] || '#8b5cf6',
                      }}
                      title={`${lang.name}: ${lang.count} repos`}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11px] text-muted">
                  {languageBreakdown.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: languageColors[lang.name] || '#8b5cf6' }}
                      />
                      <span className="text-fg/85">{lang.name}</span>
                      <span>({lang.count})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Repo Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  data-cursor="REPO"
                  className="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-accent/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-lg font-bold text-fg group-hover:text-accent transition-colors break-words">
                        {repo.name}
                      </h4>
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted group-hover:text-accent transition-colors" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t hairline flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: languageColors[repo.language] || '#8b5cf6',
                        }}
                      />
                      <span>{repo.language || 'Code'}</span>
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" /> {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" /> {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
