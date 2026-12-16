import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * PageTransition
 * Smooth cinematic transition wrapper using Framer Motion AnimatePresence.
 * Uses opacity and subtle vertical movement without leaving a CSS filter
 * containing block on the main page wrapper.
 */
export function PageTransition({ children, transitionKey }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={transitionKey}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * SectionTransitionOverlay
 * Brief, non-blocking animated gradient sweep when navigating between sections via Navbar.
 */
export function SectionTransitionOverlay({ isTransitioning }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="section-transition-overlay"
          initial={{ opacity: 0, scaleY: 0.96 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}

export default PageTransition;
