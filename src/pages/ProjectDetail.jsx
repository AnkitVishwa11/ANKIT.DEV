import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
} from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import ProjectVisual from '../components/ProjectVisual';
import { easeOutExpo } from '../animations/variants';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject = currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (project) {
      document.title = `${project.title} — ANKIT.DEV`;
    }
    return () => {
      document.title = 'ANKIT.DEV — Ankit Vishwakarma | Full Stack, IoT & Robotics Engineer';
    };
  }, [slug, project]);

  if (!project) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-fg">Project not found</h1>
        <p className="mt-3 text-muted max-w-md">
          The project you are looking for does not exist or may have been renamed.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: easeOutExpo }}
      className="relative min-h-screen pt-28 pb-24 overflow-hidden"
    >
      {/* Dynamic per-project ambient glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full blur-[150px] opacity-20"
        style={{ background: project.accent }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
        </Link>

        {/* Header */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
            style={{
              color: project.accent,
              background: `${project.accent}1f`,
              border: `1px solid ${project.accent}45`,
            }}
          >
            {project.status}
          </span>
          <span className="font-mono text-xs text-muted">
            {project.categories.join(' · ')}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-fg">
          {project.title}
        </h1>
        <p className="mt-2 text-lg sm:text-xl text-muted">{project.subtitle}</p>

        {/* Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110 transition-all"
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/75 px-5 py-2.5 text-sm font-medium text-fg hover:border-accent/50 hover:text-accent transition-colors"
            >
              <Github className="h-4 w-4" /> View Source on GitHub
            </a>
          )}
        </div>

        {/* Hero Visual */}
        <div className="mt-10 glass-card rounded-3xl p-4 sm:p-6">
          <ProjectVisual
            type={project.visualType}
            accent={project.accent}
            secondaryAccent={project.secondaryAccent}
          />
        </div>

        {/* Content Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-fg mb-3">Overview</h2>
              <p className="text-base text-muted leading-relaxed">{project.overview}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-fg mb-4">Key Features</h2>
              <ul className="space-y-3">
                {project.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm sm:text-base text-fg/85">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-1"
                      style={{ color: project.accent }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-fg mb-3">My Contribution</h2>
              <p className="text-base text-muted leading-relaxed">{project.myContribution}</p>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border hairline bg-bg/65 px-2.5 py-1 font-mono text-xs text-fg/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 flex items-start gap-3 text-xs text-muted leading-relaxed">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
              <span>{project.verificationNote}</span>
            </div>
          </aside>
        </div>

        {/* Next / Previous Navigation */}
        <div className="mt-16 pt-8 border-t hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group glass-card rounded-2xl p-5 transition-colors hover:border-accent/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                <ArrowLeft className="h-3 w-3" /> Previous
              </span>
              <div className="mt-1 font-display text-lg font-bold text-fg group-hover:text-accent transition-colors">
                {prevProject.title}
              </div>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group glass-card rounded-2xl p-5 text-left sm:text-right transition-colors hover:border-accent/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:justify-end">
                Next <ArrowRight className="h-3 w-3" />
              </span>
              <div className="mt-1 font-display text-lg font-bold text-fg group-hover:text-accent transition-colors">
                {nextProject.title}
              </div>
            </Link>
          )}
        </div>
      </div>
    </motion.main>
  );
}
