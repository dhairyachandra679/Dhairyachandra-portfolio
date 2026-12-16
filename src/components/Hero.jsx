import React from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import MagneticButton from './MagneticButton';
import Card3D from './Card3D';
import { useReducedMotion } from '../hooks/useReducedMotion';

const easeOutExpo = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { portfolio } = usePortfolio();
  const { profile, socialLinks } = portfolio;
  const prefersReducedMotion = useReducedMotion();

  const resumeHref = socialLinks?.resume_url || '/resume.pdf';

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: easeOutExpo }
        };

  return (
    <header id="home" className="hero-wrapper">
      <div className="section-container" style={{ width: '100%' }}>
        <div className="hero-grid">
          {/* Left Column: Sequential Entrance */}
          <div className="hero-content">
            <motion.div className="hero-badges-row" {...fadeUp(0)}>
              <div className="glass-pill" style={{ borderColor: 'rgba(52, 211, 153, 0.35)' }}>
                <span className="status-radar">
                  <span className="status-radar-ping" />
                  <span className="status-radar-dot" />
                </span>
                <span style={{ color: '#6ee7b7', fontWeight: 500 }}>
                  {profile.availability_status}
                </span>
              </div>

              <div className="glass-pill">
                <span>{profile.academic_year || 'Third Year'} • Diploma in IT</span>
              </div>
            </motion.div>

            <motion.h1 className="hero-title" {...fadeUp(0.08)}>
              Building digital experiences{' '}
              <span style={{ color: 'var(--accent-primary)' }}>
                that move ideas forward.
              </span>
            </motion.h1>

            <motion.p className="hero-subhead" {...fadeUp(0.16)}>
              {profile.subheadline}
            </motion.p>

            <motion.div className="hero-actions" {...fadeUp(0.24)}>
              <MagneticButton
                as="a"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary magnetic-btn-icon-shift"
              >
                <span>Explore Projects</span>
                <ArrowRight size={17} className="magnetic-icon" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={resumeHref}
                download="Dhairya_Chandra_Resume.pdf"
                className="btn-secondary magnetic-btn-icon-shift"
                title="Download Dhairya Chandra's Resume (PDF)"
              >
                <Download size={17} className="magnetic-icon" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            <motion.div className="hero-socials" {...fadeUp(0.32)}>
              <MagneticButton
                as="a"
                strength={0.22}
                href={socialLinks.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github size={18} />
              </MagneticButton>

              <MagneticButton
                as="a"
                strength={0.22}
                href={socialLinks.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </MagneticButton>

              <MagneticButton
                as="a"
                strength={0.22}
                href={`mailto:${socialLinks.email}`}
                className="social-icon-btn"
                aria-label={`Send email to ${socialLinks.email}`}
                title={`Email: ${socialLinks.email}`}
              >
                <Mail size={18} />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Clean Structured Profile Card */}
          <motion.div
            className="hero-visual-container"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: easeOutExpo }}
          >
            <Card3D className="hologram-card" maxTilt={3}>
              <div className="profile-card-top">
                <motion.div
                  className="hologram-monogram-circle"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.28, ease: easeOutExpo }}
                >
                  {profile.profile_image_url ? (
                    <img
                      src={profile.profile_image_url}
                      alt={profile.full_name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                    />
                  ) : (
                    <span className="font-mono profile-monogram-text">
                      {profile.monogram || 'DC'}
                    </span>
                  )}
                </motion.div>

                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-white)' }}>
                    {profile.full_name}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--accent-primary)', marginTop: '2px', fontWeight: 500 }}>
                    {profile.short_title}
                  </p>
                </div>
              </div>

              <div className="profile-institution-row">
                <GraduationCap size={15} color="#94a3b8" style={{ flexShrink: 0 }} />
                <span>{profile.education_summary}</span>
              </div>

              <div className="telemetry-grid">
                <div className="telemetry-cell">
                  <div className="telemetry-label">Academic Year</div>
                  <div className="telemetry-val">{profile.academic_year}</div>
                </div>
                <div className="telemetry-cell">
                  <div className="telemetry-label">CGPA</div>
                  <div className="telemetry-val">{profile.cgpa}</div>
                </div>
                <div className="telemetry-cell">
                  <div className="telemetry-label">Expected Grad</div>
                  <div className="telemetry-val">{profile.graduation_year}</div>
                </div>
                <div className="telemetry-cell">
                  <div className="telemetry-label">Status</div>
                  <div className="telemetry-val" style={{ fontSize: '0.88rem', color: '#6ee7b7' }}>
                    {profile.availability_status}
                  </div>
                </div>
              </div>

              <div className="profile-card-footer">
                <MapPin size={14} color="#64748b" />
                <span>{profile.location}</span>
              </div>
            </Card3D>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
