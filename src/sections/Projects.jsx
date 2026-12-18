import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projectCategories, projects } from '../data/projects';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filtered = useMemo(() => {
    if (activeCategory === 'All Projects') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Project Showcase"
          title="Engineered across web, cloud IoT & robotics."
          description="Every project carries its own visual identity and transparent status — distinguishing verified completed apps, active prototypes, award-winning hardware, and planned concepts."
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const isActive = category === activeCategory;
            const count =
              category === 'All Projects'
                ? projects.length
                : projects.filter((p) => p.categories.includes(category)).length;
            if (count === 0) return null;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                  isActive
                    ? 'border-accent/45 text-fg'
                    : 'hairline bg-surface/50 text-muted hover:text-fg hover:border-border/25'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent/15"
                  />
                )}
                <span>{category}</span>
                <span className="font-mono text-[10px] text-muted">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Project Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 font-mono text-[11px] text-muted text-center">
          Project schematics are original illustrative visuals — real GitHub repositories and verified live demos are linked wherever available.
        </p>
      </div>
    </section>
  );
}
