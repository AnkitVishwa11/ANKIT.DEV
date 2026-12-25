import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { certifications } from '../data/certifications';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

function CertificateCard({ cert, idx }) {
  const [imgError, setImgError] = useState(false);
  const viewerUrl = cert.driveUrl || cert.credentialUrl;
  const showImage = Boolean(cert.image) && !imgError;
  const altText = cert.issuer
    ? `${cert.title} — ${cert.issuer} certificate`
    : `${cert.title} certificate`;

  const previewContent = showImage ? (
    <div className="mb-4 flex items-center justify-center overflow-hidden rounded-lg border hairline bg-bg/45">
      <img
        src={cert.image}
        alt={altText}
        loading="lazy"
        decoding="async"
        onError={() => setImgError(true)}
        className="w-full h-auto max-h-52 object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  ) : (
    <div className="mb-4 flex h-32 w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed hairline bg-bg/45 px-3 text-center text-muted/70">
      <ImageIcon className="h-4 w-4" />
      <span className="font-mono text-[9px] uppercase tracking-wider">
        {imgError ? 'Preview Unavailable — Open in Drive' : 'Asset Placeholder'}
      </span>
    </div>
  );

  return (
    <motion.article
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

        {viewerUrl ? (
          <a
            href={viewerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${cert.title} in Google Drive`}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            {previewContent}
          </a>
        ) : (
          previewContent
        )}

        <h3 className="font-display text-lg font-bold text-fg group-hover:text-accent transition-colors">
          {cert.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-muted">{cert.issuer}</p>
      </div>

      <div className="mt-4 pt-3 border-t hairline">
        {viewerUrl ? (
          <a
            href={viewerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
          >
            <span>View Certificate</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span className="font-mono text-[10px] text-muted/75">{cert.note}</span>
        )}
      </div>
    </motion.article>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32 border-t hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Certifications"
          title="Continuous learning & verified skills."
          description="Click any certificate to open the original file directly in Google Drive. Unconfirmed certificate titles use neutral labels until verified."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certifications.map((cert, idx) => (
            <CertificateCard key={cert.id} cert={cert} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
