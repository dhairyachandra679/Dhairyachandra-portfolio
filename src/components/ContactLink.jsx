import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * ContactLink
 * Reusable, full-card clickable contact link with:
 * - Neon cyan hover glow
 * - Animated top-right arrow
 * - Custom cursor integration
 * - Proper external link attributes (target="_blank" rel="noopener noreferrer")
 * - Support for mailto: and tel: links
 */
export default function ContactLink({
  href,
  icon: Icon,
  iconColor = '#00f2fe',
  label,
  title,
  subtitle,
  external = false,
  ariaLabel
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="contact-link-card"
      data-cursor="button"
      aria-label={ariaLabel || `${title} - ${subtitle}`}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="contact-link-inner">
        <div className="contact-link-icon-wrap" style={{ color: iconColor }}>
          {Icon && <Icon size={20} />}
        </div>

        <div className="contact-link-text">
          {label && (
            <div className="contact-link-label font-mono">
              {label}
            </div>
          )}
          <div className="contact-link-title">{title}</div>
          {subtitle && (
            <div className="contact-link-subtitle">{subtitle}</div>
          )}
        </div>
      </div>

      <ArrowUpRight size={18} className="contact-link-arrow" aria-hidden="true" />
    </motion.a>
  );
}
