import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Brain,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeading from '../components/SectionHeading';
import { easeOutExpo } from '../animations/variants';

const categoryIcons = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  iot: Cpu,
  robotics: Bot,
  aiml: Brain,
  cloud: Cloud,
  tools: Wrench,
};

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const activeCategory = skillCategories.find((c) => c.id === activeId) || skillCategories[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t hairline bg-surface/20">
      <div className="pointer-events-none absolute inset-0 bg-dot-tech opacity-60" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Technical Skills"
          title="Tools, stacks & hardware ecosystems."
          description="Organized across software and embedded engineering domains. No fabricated percentages — only technologies verified from repositories or direct project work."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Code2;
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                  isActive
                    ? 'border-accent/40 text-fg'
                    : 'hairline bg-surface/50 text-muted hover:text-fg hover:border-border/25'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-accent/15"
                  />
                )}
                <Icon className="h-3.5 w-3.5" style={isActive ? { color: cat.accent } : undefined} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 corner-ticks"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b hairline">
              <div>
                <span
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: activeCategory.accent }}
                >
                  {activeCategory.skills.length} Technologies
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-fg">
                  {activeCategory.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted">
                  {activeCategory.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                <span>Verified in public GitHub repos</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {activeCategory.skills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.3 }}
                  className="group relative rounded-xl border hairline bg-bg/55 p-4 transition-all duration-250 hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-base font-semibold text-fg group-hover:text-accent transition-colors">
                      {skill.name}
                    </span>
                    {skill.verified && (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-accent/85 mt-1"
                        title="Verified via public GitHub repository"
                      />
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted">{skill.note}</p>
                  <div
                    className="mt-3 h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-full"
                    style={{ background: activeCategory.accent, opacity: 0.65 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
