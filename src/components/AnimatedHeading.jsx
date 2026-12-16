import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * AnimatedHeading
 * Clean, consistent section header with subtle eyebrow label,
 * balanced title hierarchy, and readable description.
 */
export default function AnimatedHeading({
  tagIcon: TagIcon,
  tagLabel,
  tagVariant = 'cyan',
  titlePrefix,
  titleHighlight,
  highlightGradient = 'cyan',
  description
}) {
  const prefersReducedMotion = useReducedMotion();

  const highlightClass =
    highlightGradient === 'purple' ? 'text-gradient-purple' : 'text-gradient-cyan';

  return (
    <motion.div
      style={{ marginBottom: 'var(--space-8)' }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`section-tag ${tagVariant === 'purple' ? 'section-tag-purple' : ''}`}>
        {TagIcon && <TagIcon size={14} />}
        <span>{tagLabel}</span>
      </div>

      <h2 className="section-title">
        {titlePrefix}{' '}
        <span className={highlightClass}>{titleHighlight}</span>
      </h2>

      {description && (
        <p className="section-desc">{description}</p>
      )}
    </motion.div>
  );
}
