import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import MagneticButton from './MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Footer() {
  const { portfolio } = usePortfolio();
  const { profile, socialLinks } = portfolio;
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <motion.footer
      className="footer-wrap"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="footer-glow-divider" aria-hidden="true" />

      <div className="section-container">
        <div className="footer-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="logo-badge" style={{ width: '42px', height: '42px' }}>
              <span className="font-mono" style={{ fontWeight: 800, fontSize: '1rem', color: '#00f2fe' }}>
                {profile.monogram || 'DC'}
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: '#fff' }}>
                {profile.full_name}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {profile.designation}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <MagneticButton
                as="a"
                strength={0.35}
                href={socialLinks.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </MagneticButton>

              <MagneticButton
                as="a"
                strength={0.35}
                href={socialLinks.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </MagneticButton>

              <MagneticButton
                as="a"
                strength={0.35}
                href={`mailto:${socialLinks.email}`}
                className="social-icon-btn"
                aria-label="Email Dhairya Chandra"
              >
                <Mail size={18} />
              </MagneticButton>
            </div>

            <MagneticButton
              as="button"
              type="button"
              strength={0.25}
              onClick={scrollToTop}
              className="back-to-top-btn magnetic-btn-icon-shift"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} className="magnetic-icon-up" />
            </MagneticButton>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            fontSize: '0.82rem',
            color: 'var(--text-muted)'
          }}
        >
          <div>
            &copy; {currentYear} {profile.full_name}. All rights reserved.
          </div>
          <Link
            to="/admin/login"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              textDecoration: 'none'
            }}
            title="Private Admin Portal"
          >
            <ShieldCheck size={14} />
            <span className="font-mono">Admin Portal</span>
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}
