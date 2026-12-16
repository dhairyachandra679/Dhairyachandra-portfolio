import React from 'react';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Sprout,
  Music,
  Store,
  TrendingUp,
  Film,
  Star,
  Globe
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Card3D from './Card3D';

const projectIcons = {
  'servicehub': Store,
  'agriscan-ai': Sprout,
  'vybe': Music,
  'marketmind-ai': TrendingUp,
  'tunemotion': Film
};

/**
 * ProjectCard3D
 * Interactive 3D project card with subtle perspective depth, layered shadow,
 * restrained tilt on desktop, and accessible keyboard focus.
 */
export default function ProjectCard3D({ project, onViewDetails, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const ProjectIcon = projectIcons[project.id] || Globe;
  const isFeatured = Boolean(project.isFeatured);

  const getBadgeStyle = () => {
    switch (project.badgeColor) {
      case 'emerald':
        return {
          color: '#6ee7b7',
          border: '1px solid rgba(52, 211, 153, 0.35)',
          background: 'rgba(52, 211, 153, 0.08)'
        };
      case 'cyan':
        return {
          color: '#7dd3fc',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          background: 'rgba(56, 189, 248, 0.08)'
        };
      case 'purple':
        return {
          color: '#a5b4fc',
          border: '1px solid rgba(129, 140, 248, 0.35)',
          background: 'rgba(129, 140, 248, 0.08)'
        };
      case 'pink':
      default:
        return {
          color: '#f472b6',
          border: '1px solid rgba(244, 114, 182, 0.35)',
          background: 'rgba(244, 114, 182, 0.08)'
        };
    }
  };

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.tagName === 'ARTICLE') {
        e.preventDefault();
        onViewDetails(project);
      }
    }
  };

  return (
    <motion.div
      className={isFeatured ? 'project-card-featured-wrap' : undefined}
      style={{ display: 'flex' }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      <Card3D
        as="article"
        maxTilt={isFeatured ? 2.2 : 3.2}
        className={`project-card ${isFeatured ? 'project-card-featured' : ''}`}
        data-cursor="view"
        tabIndex={0}
        aria-label={`${project.name} - ${project.subtitle}. Press Enter to view details.`}
        onKeyDown={handleCardKeyDown}
        onClick={() => onViewDetails(project)}
        style={{ cursor: 'pointer', width: '100%' }}
      >
        <div>
          {isFeatured && (
            <div className="featured-project-banner font-mono">
              <Star size={12} fill="currentColor" />
              <span>Featured Project</span>
            </div>
          )}

          {project.imageUrl && (
            <div className="project-card-cover-wrap">
              <img src={project.imageUrl} alt={project.name} className="project-card-cover-img" loading="lazy" />
            </div>
          )}

          <div className="project-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="project-card-icon-badge">
                <ProjectIcon size={17} />
              </div>
              <span className="project-category-tag font-mono">
                {project.category}
              </span>
            </div>

            <span className="project-status-badge font-mono" style={getBadgeStyle()}>
              {project.status}
            </span>
          </div>

          <h3 className="project-title">
            {project.name}
          </h3>
          {project.subtitle && (
            <div style={{ fontSize: '0.88rem', color: 'var(--accent-primary)', fontWeight: 500, marginBottom: '10px' }}>
              {project.subtitle}
            </div>
          )}

          <p className="project-desc">
            {project.shortDescription}
          </p>
        </div>

        <div>
          <div className="project-tags-list">
            {project.technologies.map((tech, idx) => (
              <span key={idx} className="project-tech-tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-card-footer">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(project);
              }}
              data-cursor="button"
              className="btn-primary project-view-btn"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              aria-label={`View full details for ${project.name}`}
            >
              <span>View Details</span>
              <ArrowUpRight size={15} className="project-arrow-icon" />
            </button>

            <div style={{ display: 'flex', gap: '8px' }} onClick={(e) => e.stopPropagation()}>
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="social-icon-btn"
                  style={{ width: '36px', height: '36px' }}
                  aria-label={`${project.name} GitHub Repository`}
                >
                  <Github size={16} />
                </a>
              )}

              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="btn-cyber-outline"
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                  aria-label={`Visit ${project.name} live demo`}
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}
