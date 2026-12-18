import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import { achievements } from '../data/achievements';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 border-t hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Achievements"
          title="Recognition earned through building."
          description="Competition and engineering challenge milestones supported by verified records."
        />

        <div className="relative pl-6 sm:pl-10 border-l hairline space-y-10">
          {achievements.map((item, idx) => {
            const Icon = idx === 0 ? Trophy : Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="relative glass-card rounded-3xl p-6 sm:p-8 hover:border-accent/35 transition-colors"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[33px] sm:-left-[49px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-bg"
                  style={{ borderColor: item.accent }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: item.accent }}
                  />
                </span>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                      style={{
                        borderColor: `${item.accent}45`,
                        background: `${item.accent}15`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            color: item.accent,
                            background: `${item.accent}18`,
                          }}
                        >
                          {item.badge}
                        </span>
                        <span className="font-mono text-[11px] text-muted">{item.teamNote}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
                        {item.event}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {item.organization} · {item.category}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {item.datePlaceholder}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-fg/85">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: item.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t hairline font-mono text-xs text-muted">
                  Project: <span className="text-fg">{item.project}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
