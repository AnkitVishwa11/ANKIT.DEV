import { motion } from 'framer-motion';
import { Award, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { certifications } from '../data/certifications';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32 border-t hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Certifications"
          title="Continuous learning & verified skills."
          description="Structured gallery of known certification areas. No fabricated certificate IDs or verification URLs — add real images in public/certificates/ and update src/data/certifications.js."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group glass-card rounded-2xl p-5 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-accent/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: `${cert.accent}45`,
                      background: `${cert.accent}15`,
                      color: cert.accent,
                    }}
                  >
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {cert.category}
                  </span>
                </div>

                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    className="mb-4 h-32 w-full rounded-lg object-cover border hairline"
                    loading="lazy"
                  />
                ) : (
                  <div className="mb-4 flex h-24 w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed hairline bg-bg/45 text-muted/70">
                    <ImageIcon className="h-4 w-4" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">
                      Asset Placeholder
                    </span>
                  </div>
                )}

                <h3 className="font-display text-lg font-bold text-fg group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-muted">{cert.issuer}</p>
              </div>

              <div className="mt-4 pt-3 border-t hairline">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] text-muted/75">{cert.note}</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
