import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import BrandLogo from './BrandLogo';

const footerLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const goTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t hairline bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b hairline">
          <div className="md:col-span-5">
            <Link to="/" aria-label="ANKIT.DEV Home" className="inline-flex items-center">
              <BrandLogo size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted leading-relaxed">{profile.tagline}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border hairline bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border hairline bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    className="text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex md:justify-end items-start">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border hairline bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-fg transition-all hover:border-accent/50 hover:text-accent"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted">
          <p>© {year} {profile.brandMark} · {profile.name}. All rights reserved.</p>
          <p>B.Tech CSE (IoT &amp; Blockchain) · {profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
