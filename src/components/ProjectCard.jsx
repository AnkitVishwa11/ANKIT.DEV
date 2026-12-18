import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectVisual from './ProjectVisual';
import { easeOutExpo } from '../animations/variants';

const statusStyles = {
  emerald: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-400',
  amber: 'border-amber-400/35 bg-amber-400/10 text-amber-400',
  violet: 'border-violet-400/35 bg-violet-400/10 text-violet-300',
  sky: 'border-sky-400/35 bg-sky-400/10 text-sky-400',
  gold: 'border-yellow-400/40 bg-yellow-400/15 text-yellow-300',
  blue: 'border-blue-400/35 bg-blue-400/10 text-blue-400',
  rose: 'border-rose-400/35 bg-rose-400/10 text-rose-400',
  lime: 'border-lime-400/35 bg-lime-400/10 text-lime-400',
  orange: 'border-orange-400/35 bg-orange-400/10 text-orange-400',
  purple: 'border-purple-400/35 bg-purple-400/10 text-purple-300',
};

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25), ease: easeOutExpo }}
      className={`group relative flex flex-col glass-card rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${project.layoutSpan || 'lg:col-span-6'}`}
      style={{
        boxShadow: 'none',
      }}
    >
      {/* Accent top border sheen on hover */}
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-[1px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />

      {/* Bespoke visual identity per project */}
      <Link to={`/projects/${project.slug}`} data-cursor="OPEN" className="block">
        <div className="transition-transform duration-500 group-hover:scale-[1.015]">
          <ProjectVisual
            type={project.visualType}
            accent={project.accent}
            secondaryAccent={project.secondaryAccent}
          />
        </div>
      </Link>

      {/* Meta & Status */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
            statusStyles[project.statusTone] || statusStyles.emerald
          }`}
        >
          {project.status}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          {project.categories.slice(0, 2).join(' · ')}
        </span>
      </div>

      {/* Title & Copy */}
      <Link to={`/projects/${project.slug}`} data-cursor="OPEN" className="mt-3 block">
        <h3 className="font-display text-2xl font-bold text-fg transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-muted">{project.subtitle}</p>
      </Link>

      <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
        {project.shortDescription}
      </p>

      {/* Tech stack chips */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="rounded-md border hairline bg-bg/60 px-2.5 py-0.5 font-mono text-[10px] text-fg/80"
          >
            {tech}
          </span>
        ))}
        {project.techStack.length > 6 && (
          <span className="rounded-md border hairline bg-bg/60 px-2 py-0.5 font-mono text-[10px] text-muted">
            +{project.techStack.length - 6}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t hairline">
        <Link
          to={`/projects/${project.slug}`}
          data-cursor="OPEN"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-fg transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex items-center gap-1 font-mono text-xs text-accent-blue hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          )}
          {!project.links.github && !project.links.live && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted/70">
              Hardware / Private
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
