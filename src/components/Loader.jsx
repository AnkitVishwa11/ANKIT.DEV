import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import BrandLogo from './BrandLogo';
import { easeOutExpo } from '../animations/variants';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let frame;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16, transition: { duration: 0.45, ease: easeOutExpo } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6 px-6">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.28em] text-muted uppercase">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Initializing System</span>
            </div>

            <BrandLogo size="lg" showMark={false} />

            <div className="w-60 sm:w-72">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-border/15">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent via-accent-blue to-accent-secondary"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex justify-between font-mono text-[11px] text-muted">
                <span>SOFTWARE · IOT · ROBOTICS</span>
                <span className="text-accent">{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete?.();
              }}
              className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted/70 hover:text-accent transition-colors"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
