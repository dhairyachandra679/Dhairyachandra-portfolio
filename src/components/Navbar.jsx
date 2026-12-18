import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';
import MagneticButton from './MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

const mobileNavLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onSectionNavigate }) {
  const prefersReducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = prevBodyOverflow || '';
      document.documentElement.style.overflow = prevHtmlOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, targetHref) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSectionNavigate?.();

    if (targetHref === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetEl = document.querySelector(targetHref);
    if (targetEl) {
      const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({
        top: Math.max(0, offsetTop),
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar-fixed ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="section-container">
        <div className="nav-container">
          {/* Clean Brand Mark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="nav-logo"
            data-cursor="nav"
            aria-label="Dhairya Chandra Homepage"
          >
            <div className="logo-badge">
              <span className="font-mono" style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent-primary)' }}>
                DC
              </span>
            </div>
            <span className="logo-text">{personalInfo.name}</span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="nav-links-desktop">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    data-cursor="nav"
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="nav-active-underline"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 32 }
                        }
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA & Mobile Toggle */}
          <div className="nav-right-group" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-primary magnetic-btn-icon-shift nav-cta-btn"
              style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            >
              <span>Let's Talk</span>
              <ArrowUpRight size={15} className="magnetic-icon" />
            </MagneticButton>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              data-cursor="button"
            >
              <div className="hamburger-box" aria-hidden="true">
                <motion.span
                  className="hamburger-line"
                  animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22 }}
                />
                <motion.span
                  className="hamburger-line"
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.18 }}
                />
                <motion.span
                  className="hamburger-line"
                  animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22 }}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Portal (opaque overlay below navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setMobileMenuOpen(false);
                  }
                }}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <ul className="mobile-nav-list">
                  {mobileNavLinks.map((link) => {
                    const targetId = link.href.substring(1);
                    const isActive =
                      activeSection === targetId ||
                      (targetId === 'certificates' && activeSection === 'achievements');
                    return (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={`mobile-nav-item ${isActive ? 'active' : ''}`}
                        >
                          <span>{link.name}</span>
                          <ArrowUpRight size={18} opacity={isActive ? 1 : 0.4} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </nav>
  );
}
