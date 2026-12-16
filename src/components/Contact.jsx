import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedHeading from './AnimatedHeading';
import { ScrollReveal } from './ScrollReveal';
import MagneticButton from './MagneticButton';
import ContactLink from './ContactLink';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Contact() {
  const { portfolio } = usePortfolio();
  const { socialLinks, profile } = portfolio;

  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const emailAddress = socialLinks?.email || profile?.email || 'dhairyachandra9@gmail.com';
  const linkedinUrl = socialLinks?.linkedin_url || 'https://www.linkedin.com/in/dhairya-chandra-371820352/';
  const githubUrl = socialLinks?.github_url || 'https://github.com/dhairyachandra679';
  const rawPhone = socialLinks?.phone || profile?.phone || '7984827627';
  const phoneNumber = rawPhone === 'XXXXXXX627' ? '7984827627' : rawPhone;
  const telHref = `tel:${String(phoneNumber).replace(/\s+/g, '')}`;
  const locationText = socialLinks?.location || profile?.location || 'Jamnagar, Gujarat, India';

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a brief message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters.';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionStatus(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    const subject = encodeURIComponent(
      formData.subject.trim() || `[Portfolio Connect] New message from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hello Dhairya,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent via Dhairya Chandra Portfolio Website`
    );

    const mailtoUrl = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setIsSubmitting(false);
      window.location.href = mailtoUrl;
      setSubmissionStatus('mailto-prepared');
    }, 350);
  };

  return (
    <section id="contact" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          tagIcon={Mail}
          tagLabel="Contact"
          tagVariant="cyan"
          titlePrefix="Let's Build"
          titleHighlight="Something Great."
          highlightGradient="cyan"
          description={socialLinks?.contact_description || 'Seeking Software Developer and IT internship opportunities. Reach out directly via email, LinkedIn, GitHub, or phone.'}
        />

        <div className="contact-grid">
          <ScrollReveal direction="right" duration={0.5}>
            <div className="contact-card-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '10px', color: 'var(--text-white)' }}>
                  Direct Channels
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.65', marginBottom: '20px' }}>
                  Click any channel below to email me directly, connect on LinkedIn, or view my GitHub profile.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <ContactLink
                    href={`mailto:${emailAddress}`}
                    icon={Mail}
                    iconColor="#38bdf8"
                    label="Email"
                    title={emailAddress}
                    subtitle="Opens your default email client"
                    ariaLabel={`Send email to ${emailAddress}`}
                  />

                  <ContactLink
                    href={linkedinUrl}
                    icon={Linkedin}
                    iconColor="#38bdf8"
                    label="LinkedIn"
                    title="LinkedIn Profile"
                    subtitle={linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    external
                    ariaLabel="Open Dhairya Chandra LinkedIn Profile in new tab"
                  />

                  <ContactLink
                    href={githubUrl}
                    icon={Github}
                    iconColor="#a5b4fc"
                    label="GitHub"
                    title="GitHub Profile"
                    subtitle={githubUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    external
                    ariaLabel="Open Dhairya Chandra GitHub Profile in new tab"
                  />

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                    <ContactLink
                      href={telHref}
                      icon={Phone}
                      iconColor="#34d399"
                      label="Phone"
                      title={phoneNumber}
                      ariaLabel={`Call ${phoneNumber}`}
                    />

                    <div className="contact-link-card" style={{ cursor: 'default' }}>
                      <div className="contact-link-inner">
                        <div className="contact-link-icon-wrap" style={{ color: '#94a3b8' }}>
                          <MapPin size={18} />
                        </div>
                        <div className="contact-link-text">
                          <div className="contact-link-label font-mono">Location</div>
                          <div className="contact-link-title" style={{ fontSize: '0.86rem' }}>{locationText}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <span className="status-radar">
                    <span className="status-radar-ping" />
                    <span className="status-radar-dot" />
                  </span>
                  <span>{profile?.availability_status || 'Available for Internships'}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" duration={0.5} delay={0.06}>
            <div className="contact-card-box">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-white)' }}>
                Send a Message
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
                Launch your default email app pre-addressed to{' '}
                <a
                  href={`mailto:${emailAddress}`}
                  style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
                >
                  {emailAddress}
                </a>.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Your Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    aria-required="true"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.div
                        className="error-text"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                      >
                        <AlertCircle size={13} />
                        <span>{errors.name}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">Your Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    aria-required="true"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.div
                        className="error-text"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                      >
                        <AlertCircle size={13} />
                        <span>{errors.email}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">Subject (Optional)</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Project inquiry"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                    aria-required="true"
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.div
                        className="error-text"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                      >
                        <AlertCircle size={13} />
                        <span>{errors.message}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <AnimatePresence>
                  {submissionStatus === 'mailto-prepared' && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="admin-alert info"
                      style={{ marginBottom: '16px' }}
                    >
                      <Mail size={17} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <strong>Default email client opened.</strong>
                        <p style={{ marginTop: '2px', fontSize: '0.82rem' }}>
                          Please review and send the draft from your email app.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary magnetic-btn-icon-shift"
                  style={{ width: '100%', padding: '12px 18px' }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="spin-icon" />
                      <span>Opening Email App...</span>
                    </>
                  ) : (
                    <>
                      <span>Open in Email App</span>
                      <Send size={15} className="magnetic-icon" />
                    </>
                  )}
                </MagneticButton>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
