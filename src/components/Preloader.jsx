import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Preloader
 * Brief, understated initial transition (380ms) with DC monogram.
 * Automatically skipped if prefers-reduced-motion is active.
 */
export default function Preloader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 380);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {isVisible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
          }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-monogram font-mono"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            DC
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
