import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useNavigation';
import ThemeToggle from './ThemeToggle';
import BrandLogo from './BrandLogo';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Awards' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

const trackedIds = ['home', ...navLinks.map((l) => l.id)];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection(trackedIds);
  const isHome = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress rail */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-blue to-accent-secondary"
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
              scrolled
                ? 'glass-panel shadow-lg shadow-black/15'
                : 'border border-transparent bg-transparent'
            }`}
          >
            {/* Brand */}
            <Link
              to="/"
              onClick={() => {
                if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="ANKIT.DEV Home"
              className="inline-flex items-center"
            >
              <BrandLogo size="md" />
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = isHome && activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                        isActive ? 'text-accent' : 'text-muted hover:text-fg'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-accent/10 border border-accent/25"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => handleNavClick('resume')}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-black transition-all hover:brightness-110 glow-accent-sm"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border hairline bg-surface/70 text-fg hover:border-accent/50 hover:text-accent transition-colors"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl lg:hidden pt-24 px-6 pb-10 flex flex-col justify-between"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className="w-full flex items-center justify-between border-b hairline py-4 text-left font-display text-2xl font-semibold text-fg hover:text-accent transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28 }}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('resume')}
                  className="w-full flex items-center justify-between border-b hairline py-4 text-left font-display text-2xl font-semibold text-accent"
                >
                  <span>Resume</span>
                  <span className="font-mono text-xs">PDF</span>
                </button>
              </motion.li>
            </ul>

            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>{profile.location}</span>
              <div className="flex gap-4">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
