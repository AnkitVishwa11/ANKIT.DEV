import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target.closest('a, button, [role="button"], [data-cursor]');
      if (target) {
        setHovered(true);
        setLabel(target.getAttribute('data-cursor') || '');
      } else {
        setHovered(false);
        setLabel('');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Inner sharp dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-accent"
      />
      {/* Magnetic outer ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: label ? 70 : hovered ? 44 : 28,
          height: label ? 70 : hovered ? 44 : 28,
          opacity: hovered ? 0.95 : 0.45,
          backgroundColor: hovered ? 'rgba(0, 255, 136, 0.1)' : 'rgba(0, 0, 0, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-accent/70"
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold tracking-widest text-accent uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
