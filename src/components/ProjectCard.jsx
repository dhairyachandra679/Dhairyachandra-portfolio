import React from 'react';
import { ExternalLink, Github, ArrowRight, Sparkles, Layers, Activity } from 'lucide-react';

export default function ProjectCard({ project, onViewDetails }) {
  const getBadgeStyle = () => {
    switch (project.badgeColor) {
      case 'cyan':
        return {
          color: '#67e8f9',
          border: '1px solid rgba(0, 242, 254, 0.35)',
          background: 'rgba(0, 242, 254, 0.08)'
        };
      case 'purple':
        return {
          color: '#c084fc',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          background: 'rgba(168, 85, 247, 0.08)'
        };
      case 'pink':
      default:
        return {
          color: '#f472b6',
          border: '1px solid rgba(236, 72, 153, 0.35)',
          background: 'rgba(236, 72, 153, 0.08)'
        };
    }
  };

  return (
    <article className="project-card">
      {/* Top Header */}
      <div>
        <div className="project-card-header">
          <span className="project-category-tag font-mono">
            {project.category}
          </span>
          <span className="project-status-badge font-mono" style={getBadgeStyle()}>
            ● {project.status}
          </span>
        </div>

        {/* Project Name */}
        <h3 className="project-title text-gradient-cyber">
          {project.name}
        </h3>

        {/* Short Description */}
        <p className="project-desc">
          {project.shortDescription}
        </p>
      </div>

      {/* Middle: Technologies tags */}
      <div>
        <div className="project-tags-list">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span key={idx} className="project-tech-tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="project-tech-tag" style={{ color: 'var(--accent-purple-light)' }}>
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="project-card-footer">
          <button
            onClick={() => onViewDetails(project)}
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            aria-label={`View full details for ${project.name}`}
          >
            <span>View Details</span>
            <ArrowRight size={15} />
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                style={{ width: '36px', height: '36px' }}
                aria-label={`${project.name} GitHub Repository`}
              >
                <Github size={16} />
              </a>
            ) : (
              <span
                className="social-icon-btn"
                style={{ width: '36px', height: '36px', opacity: 0.4, cursor: 'not-allowed' }}
                title="Repository private / in development"
              >
                <Github size={16} />
              </span>
            )}

            {project.links.demo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                style={{ width: '36px', height: '36px' }}
                aria-label={`${project.name} Live Demo`}
              >
                <ExternalLink size={16} />
              </a>
            ) : (
              <span
                className="social-icon-btn"
                style={{ width: '36px', height: '36px', opacity: 0.4, cursor: 'not-allowed' }}
                title="Prototype demo in development"
              >
                <ExternalLink size={16} />
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
