import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic foundation."
        />

        {profile.education.map((edu, idx) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-10 corner-ticks"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {edu.status}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-fg">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base sm:text-lg font-medium text-fg/85">
                    Specialization: {edu.specialization}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="font-medium text-fg/80">{edu.institution}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {edu.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border hairline bg-bg/60 px-4 py-2.5 font-mono text-xs text-muted self-start">
                {edu.duration}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t hairline">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-3">
                Key Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border hairline bg-bg/55 px-3 py-1.5 text-xs font-medium text-fg/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
