import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../animations/variants';

export default function SectionHeading({ index, label, title, description, align = 'left' }) {
  const centered = align === 'center';
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={`mb-12 sm:mb-16 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent ${
          centered ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-muted">{index}</span>}
        <span className="h-[1px] w-7 bg-accent/60" />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-fg leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
