import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { supabase, isSupabaseConfigured } from '../services/supabase';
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
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');

  const emailAddress = socialLinks?.email || profile?.email || 'dhairyachandra9@gmail.com';
  const linkedinUrl = socialLinks?.linkedin_url || 'https://www.linkedin.com/in/dhairya-chandra-371820352/';
  const githubUrl = socialLinks?.github_url || 'https://github.com/dhairyachandra679';
  const locationText = socialLinks?.location || profile?.location || 'Jamnagar, Gujarat, India';

  const rawDescription =
    socialLinks?.contact_description ||
    'Seeking Software Developer and IT internship opportunities. Reach out directly via email, LinkedIn, or GitHub.';
  const contactDescription = rawDescription
    .replace(/,\s*GitHub,\s*or phone\.?/i, ', or GitHub.')
    .replace(/\s*or phone\.?/i, '.');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters.';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submissionStatus) {
      setSubmissionStatus(null);
      setStatusMessage('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `[Portfolio Inquiry] Message from ${formData.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hello Dhairya,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}\n\nSent via Dhairya Chandra Portfolio`
    );
    return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus(null);
    setStatusMessage('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setSubmissionStatus('error');
      setStatusMessage(
        `Direct form submission is not configured yet. Please email me directly at ${emailAddress} or open your email app below.`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        }
      ]);

      if (error) {
        throw error;
      }

      setSubmissionStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmissionStatus('error');
      setStatusMessage(
        `Unable to submit your message right now. Please email me directly at ${emailAddress} or open your email app below.`
      );
    } finally {
      setIsSubmitting(false);
    }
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
          description={contactDescription}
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

                  <div className="contact-link-card" style={{ cursor: 'default' }}>
                    <div className="contact-link-inner">
                      <div className="contact-link-icon-wrap" style={{ color: '#94a3b8' }}>
                        <MapPin size={18} />
                      </div>
                      <div className="contact-link-text">
                        <div className="contact-link-label font-mono">Location</div>
                        <div className="contact-link-title" style={{ fontSize: '0.88rem' }}>{locationText}</div>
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
                Have an internship opportunity or project inquiry? Send a message below or email{' '}
                <a
                  href={`mailto:${emailAddress}`}
                  style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
                >
                  {emailAddress}
                </a>.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Full Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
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
                  <label htmlFor="contact-email" className="form-label">Email Address *</label>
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
                  <label htmlFor="contact-subject" className="form-label">Subject *</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Project inquiry"
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    aria-required="true"
                  />
                  <AnimatePresence>
                    {errors.subject && (
                      <motion.div
                        className="error-text"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                      >
                        <AlertCircle size={13} />
                        <span>{errors.subject}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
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
                  {submissionStatus === 'success' && (
                    <motion.div
                      role="status"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="admin-alert success"
                      style={{ marginBottom: '16px' }}
                    >
                      <CheckCircle2 size={17} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <strong>Message sent.</strong>
                        <p style={{ marginTop: '2px', fontSize: '0.82rem' }}>{statusMessage}</p>
                      </div>
                    </motion.div>
                  )}

                  {submissionStatus === 'error' && (
                    <motion.div
                      role="alert"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="admin-alert error"
                      style={{ marginBottom: '16px', flexDirection: 'column', gap: '10px' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <AlertCircle size={17} style={{ marginTop: '2px', flexShrink: 0 }} />
                        <div>
                          <strong>Message could not be sent via form.</strong>
                          <p style={{ marginTop: '2px', fontSize: '0.82rem' }}>{statusMessage}</p>
                        </div>
                      </div>
                      <a
                        href={buildMailtoHref()}
                        className="btn-cyber-outline"
                        style={{ alignSelf: 'flex-start' }}
                      >
                        <Mail size={14} />
                        <span>Open in Email App</span>
                        <ExternalLink size={13} />
                      </a>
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
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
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
