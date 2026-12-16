import React from 'react';
import { Award, Trophy, Cloud, Eye, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Card3D from './Card3D';

const typeIcons = {
  achievement: Trophy,
  certification: Award,
  training: Cloud
};

/**
 * CertificateCard
 * Displays certificate title, issuing organization, small icon,
 * and View Certificate button (or "Certificate preview coming soon").
 * Uses Card3D for subtle layered 3D depth on desktop.
 */
export default function CertificateCard({ certificate, onViewCertificate, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const IconComponent = typeIcons[certificate.type] || Award;
  const isAward = certificate.type === 'achievement';
  const completionDate = certificate.issue_date || certificate.issueDate;

  return (
    <motion.div
      style={{ display: 'flex' }}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card3D
        as="article"
        maxTilt={3.2}
        className={`certificate-card ${isAward ? 'certificate-card-award' : ''}`}
        style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '20px' }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div
              className={isAward ? 'award-trophy-badge' : 'info-card-icon-wrap icon-cyan'}
              style={{ width: '38px', height: '38px', marginBottom: 0, flexShrink: 0 }}
            >
              <IconComponent size={18} />
            </div>
            <span
              className="project-category-tag font-mono"
              style={{ color: isAward ? '#fcd34d' : 'var(--accent-primary)' }}
            >
              {certificate.organization}
            </span>
          </div>

          <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#fff', lineHeight: '1.35' }}>
            {certificate.title}
          </h3>
          {completionDate && (
            <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              {completionDate}
            </div>
          )}
        </div>

        <div>
          {certificate.isAvailable ? (
            <button
              type="button"
              onClick={() => onViewCertificate(certificate)}
              data-cursor="button"
              className="btn-primary"
              style={{ width: '100%', padding: '10px 16px', fontSize: '0.86rem' }}
              aria-label={`View certificate for ${certificate.title}`}
            >
              <Eye size={16} />
              <span>View Certificate</span>
            </button>
          ) : (
            <div className="cert-coming-soon-pill font-mono">
              <Clock size={14} color="#94a3b8" />
              <span>Certificate preview coming soon</span>
            </div>
          )}
        </div>
      </Card3D>
    </motion.div>
  );
}
