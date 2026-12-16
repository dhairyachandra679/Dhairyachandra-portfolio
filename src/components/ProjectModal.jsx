import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Workflow,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * ProjectModal
 * Rendered via ReactDOM.createPortal into document.body.
 */
export default function ProjectModal({ project, isOpen, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !project) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow || '';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, project, onClose]);

  if (typeof document === 'undefined') return null;

  const getStatusStyle = (badgeColor) => {
    switch (badgeColor) {
      case 'emerald':
        return {
          borderColor: 'rgba(16, 185, 129, 0.45)',
          color: '#6ee7b7',
          background: 'rgba(16, 185, 129, 0.1)'
        };
      case 'cyan':
        return {
          borderColor: 'rgba(0, 242, 254, 0.4)',
          color: '#67e8f9',
          background: 'rgba(0, 242, 254, 0.08)'
        };
      case 'purple':
        return {
          borderColor: 'rgba(168, 85, 247, 0.4)',
          color: '#c084fc',
          background: 'rgba(168, 85, 247, 0.08)'
        };
      default:
        return {
          borderColor: 'rgba(236, 72, 153, 0.4)',
          color: '#f472b6',
          background: 'rgba(236, 72, 153, 0.08)'
        };
    }
  };

  const allScreenshots = [
    ...(project?.imageUrl ? [project.imageUrl] : []),
    ...(Array.isArray(project?.screenshots) ? project.screenshots : [])
  ].filter((url, idx, arr) => Boolean(url) && arr.indexOf(url) === idx);

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key={`modal-backdrop-${project.id}`}
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            key={`modal-card-${project.id}`}
            className="modal-content-card"
            onClick={(e) => e.stopPropagation()}
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 12 }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="button"
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '14px', paddingRight: '42px' }}>
              {project.isFeatured && (
                <span className="featured-project-banner font-mono" style={{ marginBottom: 0 }}>
                  <Star size={12} fill="#00f2fe" color="#00f2fe" />
                  <span>Featured Project</span>
                </span>
              )}
              <span className="project-category-tag font-mono">
                {project.category}
              </span>
              <span
                className="project-status-badge font-mono"
                style={getStatusStyle(project.badgeColor)}
              >
                ● {project.status}
              </span>
            </div>

            <h2 id="modal-project-title" className="text-gradient-cyber" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '4px', paddingRight: '42px' }}>
              {project.name}
            </h2>
            {project.subtitle && (
              <div style={{ fontSize: '0.98rem', color: 'var(--accent-purple-light)', fontWeight: 500, marginBottom: '16px' }}>
                {project.subtitle}
              </div>
            )}

            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '24px' }}>
              {project.fullDescription}
            </p>

            {/* Screenshots / Project Images (when uploaded) */}
            {allScreenshots.length > 0 && (
              <div style={{ marginBottom: '26px' }}>
                <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  PROJECT SCREENSHOTS //
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {allScreenshots.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`${project.name} screenshot ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: '170px',
                        objectFit: 'cover',
                        borderRadius: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {project.features && project.features.length > 0 && (
              <div style={{ marginBottom: '26px' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--text-white)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Workflow size={18} color="#a855f7" />
                  <span>Main Features &amp; Objectives</span>
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)'
                      }}
                    >
                      <CheckCircle2 size={16} color="#00f2fe" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div style={{ marginBottom: '28px' }}>
                <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  FOCUS AREAS &amp; TAGS //
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="font-mono"
                      style={{
                        fontSize: '0.8rem',
                        padding: '5px 12px',
                        borderRadius: '6px',
                        background: 'rgba(168, 85, 247, 0.1)',
                        border: '1px solid rgba(168, 85, 247, 0.3)',
                        color: '#e9d5ff'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ padding: '18px 20px', borderRadius: '14px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Info size={18} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {project.links?.statusMessage}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="button"
                      className="btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                    >
                      <Github size={16} />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="button"
                      className="btn-primary"
                      style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
