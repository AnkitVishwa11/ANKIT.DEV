import { motion } from 'framer-motion';
import { Code2, Cpu, Radio } from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from '../components/SectionHeading';
import ProfileAvatar from '../components/ProfileAvatar';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/variants';

const pillarIcons = {
  accent: Code2,
  blue: Radio,
  secondary: Cpu,
};

const pillarColorClasses = {
  accent: 'text-accent border-accent/25 bg-accent/10',
  blue: 'text-accent-blue border-accent-blue/25 bg-accent-blue/10',
  secondary: 'text-accent-secondary border-accent-secondary/25 bg-accent-secondary/10',
};

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title={
            <>
              Bridging <span className="text-accent">scalable software</span> with{' '}
              <span className="text-accent-secondary">physical systems</span>.
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Editorial Story */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="lg:col-span-7 space-y-6"
          >
            <motion.p
              variants={fadeUp}
              className="font-display text-2xl sm:text-3xl font-medium text-fg leading-snug"
            >
              “{profile.about.lead}”
            </motion.p>

            <div className="space-y-4 text-base text-muted leading-relaxed">
              {profile.about.paragraphs.map((paragraph, i) => (
                <motion.p key={i} variants={fadeUp} custom={i * 0.05}>
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Focus Areas / Interests */}
            <motion.div variants={fadeUp} className="pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-3">
                Core Technical Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border hairline bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-fg/85 transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Engineering Pillars & Identity Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            <motion.div
              variants={fadeUp}
              className="glass-card rounded-2xl p-6 flex items-center gap-5 corner-ticks"
            >
              <ProfileAvatar size="lg" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  {profile.brandMark}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-fg truncate">
                  {profile.name}
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  B.Tech CSE (IoT &amp; Blockchain)
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  BBD University · {profile.location}
                </p>
              </div>
            </motion.div>

            {profile.about.pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.accent] || Code2;
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUp}
                  className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:border-accent/35"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillarColorClasses[pillar.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Animated Engineering Journey Timeline */}
        <div className="mt-20 pt-14 border-t hairline">
          <div className="mb-10 flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Development Journey
            </h3>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Software × Hardware Evolution
            </span>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.about.journey.map((step, index) => (
              <motion.article
                key={step.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="relative glass-card rounded-2xl p-6 flex flex-col justify-between group hover:border-accent/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-accent">
                      PHASE {step.phase}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-accent/60 group-hover:bg-accent transition-colors" />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {step.label}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-fg">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-border/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.85, delay: 0.15 + index * 0.1 }}
                    className="h-full origin-left bg-gradient-to-r from-accent to-accent-secondary"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
