import { motion } from 'framer-motion';
import { Download, Eye, FileText, Info } from 'lucide-react';
import { profile } from '../data/profile';
import { achievements } from '../data/achievements';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

export default function Resume() {
  return (
    <section id="resume" className="relative py-24 sm:py-32 border-t hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          label="Resume"
          title="Curriculum Vitae."
          description="Quick structured overview alongside a configurable local PDF download path."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-6 sm:p-10 corner-ticks"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Structured Preview */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
                  {profile.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-accent">
                  B.Tech CSE (IoT &amp; Blockchain) · Babu Banarasi Das University, Lucknow
                </p>
                <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                  {profile.resume.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t hairline">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-2">
                    Key Domains
                  </p>
                  <p className="text-sm text-fg/85 leading-relaxed">
                    Full Stack MERN, Python/Flask APIs, React + TypeScript, PostgreSQL &amp; MongoDB, ESP32/Arduino IoT, Docker &amp; AWS EC2.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-2">
                    Highlights
                  </p>
                  <ul className="space-y-1 text-sm text-fg/85">
                    {achievements.map((a) => (
                      <li key={a.id}>
                        • {a.event} — {a.badge} ({a.project})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Download Controls */}
            <div className="lg:col-span-4 flex flex-col gap-3 rounded-2xl border hairline bg-bg/55 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-fg">Resume PDF</div>
                  <div className="font-mono text-[10px] text-muted">
                    {profile.resume.fileName}
                  </div>
                </div>
              </div>

              <a
                href={profile.resume.downloadUrl || profile.resume.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black hover:brightness-110 transition-all glow-accent-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={profile.resume.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border hairline bg-surface px-5 py-3 text-sm font-medium text-fg hover:border-accent/50 hover:text-accent transition-colors"
              >
                <Eye className="h-4 w-4" />
                <span>View Resume</span>
              </a>

              {profile.resume.isPlaceholderMissing && (
                <div className="mt-2 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 p-3 text-[11px] text-amber-300/90 leading-relaxed">
                  <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>
                    Drop your real PDF at <code>public/resume/{profile.resume.fileName}</code> (no fake resume was generated).
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
