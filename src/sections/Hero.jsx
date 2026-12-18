import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import HeroFallbackVisual from '../components/HeroFallbackVisual';
import { easeOutExpo } from '../animations/variants';

const HeroScene3D = lazy(() => import('../components/HeroScene3D'));

const domains = ['Full Stack', 'IoT', 'Robotics', 'AI / ML', 'Blockchain'];

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background atmospheric grid + subtle ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-tech opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[130px] opacity-25"
        style={{ background: isDark ? '#00ff88' : '#00a35a' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[460px] w-[460px] rounded-full blur-[140px] opacity-20"
        style={{ background: '#8b5cf6' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {profile.availableForOpportunities && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: easeOutExpo }}
                className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>{profile.availabilityText}</span>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: easeOutExpo }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-muted mb-3"
            >
              Software &amp; Hardware Engineer · {profile.location}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: easeOutExpo }}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-fg leading-[1.02]"
            >
              {profile.firstName}{' '}
              <span className="text-gradient-brand">{profile.lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: easeOutExpo }}
              className="mt-5 font-display text-xl sm:text-2xl text-fg/90 max-w-2xl leading-snug"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: easeOutExpo }}
              className="mt-4 text-sm sm:text-base text-muted max-w-xl leading-relaxed"
            >
              {profile.shortIntro}
            </motion.p>

            {/* Domain tags */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: easeOutExpo }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-md border hairline bg-surface/65 px-3 py-1 font-mono text-[11px] text-fg/85"
                >
                  {domain}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: easeOutExpo }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-all hover:brightness-110 glow-accent-sm"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('resume')}
                data-cursor="PDF"
                className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/75 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-full border hairline bg-transparent px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-accent/40 hover:text-fg"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.58 }}
              className="mt-8 flex items-center gap-4"
            >
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-accent transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>github.com/AnkitVishwa11</span>
              </a>
              <span className="h-3.5 w-[1px] bg-border/20" />
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-accent transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Interactive 3D Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
            className="lg:col-span-5 order-1 lg:order-2 relative h-[320px] sm:h-[400px] lg:h-[500px] w-full"
          >
            {/* Technical frame accents */}
            <div className="pointer-events-none absolute inset-4 rounded-3xl border hairline corner-ticks" />
            <div className="pointer-events-none absolute top-7 right-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted hidden sm:block">
              INTERACTIVE · 3D CORE
            </div>
            <div className="pointer-events-none absolute bottom-7 left-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted hidden sm:block">
              MOVE CURSOR TO ORBIT
            </div>

            <Suspense fallback={<HeroFallbackVisual />}>
              <HeroScene3D isDark={isDark} />
            </Suspense>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="mt-10 hidden sm:flex items-center justify-center">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-muted hover:text-accent transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
