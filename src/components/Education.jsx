import React from 'react';
import { GraduationCap, Calendar, Clock, Building, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedHeading from './AnimatedHeading';
import { ScrollReveal } from './ScrollReveal';
import Card3D from './Card3D';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Education() {
  const { portfolio } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  const entries = (portfolio.education || []).filter((e) => e.is_published !== false);

  return (
    <section id="education" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          tagIcon={GraduationCap}
          tagLabel="Academic Background"
          tagVariant="cyan"
          titlePrefix="Education &"
          titleHighlight="Credentials."
          highlightGradient="cyan"
          description="Academic qualifications from my Information Technology diploma and secondary education."
        />

        <div className="education-timeline" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {entries.map((entry, idx) => {
            const isHighlight = idx === 0;
            const timelineLabel = entry.graduation_year
              ? (entry.graduation_year.startsWith('20') ? `Expected Graduation: ${entry.graduation_year}` : entry.graduation_year)
              : '';

            return (
              <div key={entry.id} style={{ position: 'relative' }}>
                <motion.div
                  className="timeline-node"
                  style={{
                    background: isHighlight ? 'var(--accent-primary)' : 'var(--accent-secondary)'
                  }}
                  initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                  whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />

                <ScrollReveal direction="up" delay={idx * 0.08} duration={0.45}>
                  <Card3D
                    maxTilt={2.5}
                    className="glass-card"
                    style={{
                      padding: '24px',
                      borderColor: isHighlight ? 'rgba(56, 189, 248, 0.25)' : undefined
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                      <div>
                        <span
                          className="project-category-tag font-mono"
                          style={{ color: isHighlight ? 'var(--accent-primary)' : 'var(--accent-purple-light)' }}
                        >
                          {entry.level}
                        </span>
                        <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-white)', marginTop: '4px' }}>
                          {entry.degree}
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginTop: '6px', fontSize: '0.96rem', fontWeight: 500 }}>
                          <Building size={15} color="#38bdf8" />
                          <span>{entry.institution}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                        {entry.academic_year && (
                          <div className="glass-pill">
                            <Clock size={14} color="#38bdf8" />
                            <span className="font-mono" style={{ color: '#fff' }}>
                              {entry.academic_year}
                            </span>
                          </div>
                        )}
                        {entry.metric_value && (
                          <div className="glass-pill">
                            <Award size={14} color="#a5b4fc" />
                            <span className="font-mono" style={{ color: '#e0e7ff' }}>
                              {entry.metric_label || 'CGPA'}: {entry.metric_value}
                            </span>
                          </div>
                        )}
                        {timelineLabel && (
                          <div className="glass-pill">
                            <Calendar size={14} color="#94a3b8" />
                            <span className="font-mono">
                              {timelineLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card3D>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
