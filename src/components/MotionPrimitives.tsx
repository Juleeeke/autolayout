import React, { memo, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Isolated perpetual breathing status dot (memoized to prevent parent re-renders)
 */
export const LivePulseDot = memo(function LivePulseDot({ className = '' }: { className?: string }) {
  return (
    <motion.span
      className={`live-pulse-dot ${className}`}
      animate={{ opacity: [0.45, 1, 0.45], scale: [0.92, 1.08, 0.92] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
});

/**
 * Machined hardware-feel Magnetic "ala." trigger button.
 * Uses Framer Motion useMotionValue + useSpring strictly outside the React render cycle.
 */
interface MagneticAlaButtonProps {
  onClick: () => void;
}

export const MagneticAlaButton = memo(function MagneticAlaButton({
  onClick,
}: MagneticAlaButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.4 });
  const textX = useTransform(springX, (v) => v * 0.55);
  const textY = useTransform(springY, (v) => v * 0.55);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-5, Math.min(5, dx * 0.08)));
    rawY.set(Math.max(-3, Math.min(3, dy * 0.14)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className="ala-draw-btn"
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      title="ala. — Generate new layout respecting active Gene Locks (Space)"
    >
      <motion.span className="ala-wordmark" style={{ x: textX, y: textY }}>
        ala<span className="ala-dot">.</span>
      </motion.span>
      <span className="ala-tag">SPACE</span>
    </motion.button>
  );
});

/**
 * Dynamic Island-style Liquid Glass floating toast with spring physics
 */
export const DynamicIslandToast = memo(function DynamicIslandToast({
  message,
}: {
  message: string | null;
}) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          className="dynamic-island-toast"
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <LivePulseDot />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
