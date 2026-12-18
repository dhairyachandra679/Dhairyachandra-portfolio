import React, { useState } from 'react';
import { Trophy, Cloud, CheckCircle2, Calendar } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveCertificatePreviewUrl } from '../services/certificateService';
import AnimatedHeading from './AnimatedHeading';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ScrollReveal';
import CertificateCard from './CertificateCard';
import CertificatePreviewModal from './CertificatePreviewModal';
import Card3D from './Card3D';

export default function AchievementsTraining() {
  const { portfolio } = usePortfolio();
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isCertViewerOpen, setIsCertViewerOpen] = useState(false);

  const isUdemyCert = (cert) =>
    (cert.organization || '').toLowerCase().includes('udemy') ||
    (cert.title || '').toLowerCase().includes('udemy') ||
    cert.id === 'product-ai-design';

  const isSemiCert = (cert) =>
    (cert.title || '').toLowerCase().includes('semiconductor') ||
    cert.id === 'introduction-to-semiconductors';

  const isScalerCert = (cert) =>
    (cert.organization || '').toLowerCase().includes('scaler') ||
    (cert.title || '').toLowerCase().includes('voice grand finale') ||
    cert.id === 'scaler-flow-participation';

  const getCertRank = (cert) => {
    if (isUdemyCert(cert)) return 1000; // Always last
    if (isScalerCert(cert)) return 950; // New entry before Udemy
    if (isSemiCert(cert)) return 900;   // Existing Semiconductors before Scaler & Udemy
    return Number(cert.display_order ?? 99);
  };

  const visibleCertificates = (portfolio.certificates || [])
    .filter((c) => c.is_published !== false)
    .map((c) => ({
      ...c,
      isAvailable: c.isAvailable !== undefined ? c.isAvailable : Boolean(c.storage_path || (c.file_path && c.status !== 'Coming Soon'))
    }))
    .sort((a, b) => getCertRank(a) - getCertRank(b));

  const trainingList = (portfolio.training || []).filter((t) => t.is_published !== false);

  const handleViewCertificate = async (cert) => {
    if (!cert?.isAvailable) return;
    let resolvedUrl = cert.file_path || cert.filePath;
    if (cert.storage_path) {
      const signed = await resolveCertificatePreviewUrl(cert);
      if (signed) resolvedUrl = signed;
    }
    setSelectedCertificate({ ...cert, filePath: resolvedUrl });
    setIsCertViewerOpen(true);
  };

  const handleCloseCertViewer = () => {
    setIsCertViewerOpen(false);
    setSelectedCertificate(null);
  };

  return (
    <section id="achievements" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          tagIcon={Trophy}
          tagLabel="Certificates & Achievements"
          tagVariant="purple"
          titlePrefix="Certificates &"
          titleHighlight="Achievements."
          highlightGradient="purple"
          description="Certifications, national-level project recognition, and practical Cloud & AI training. Click View Certificate on an available entry to open its preview."
        />

        {/* Certificates Grid */}
        <div id="certificates" className="certificates-grid">
          {visibleCertificates.map((cert, idx) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={idx}
              onViewCertificate={handleViewCertificate}
            />
          ))}
        </div>

        {/* Training & Coursework Cards */}
        {trainingList.map((trn) => (
          <ScrollReveal key={trn.id} direction="up" delay={0.12} style={{ marginTop: '28px' }}>
            <Card3D maxTilt={2} className="glass-card" style={{ padding: '28px', borderColor: 'rgba(56, 189, 248, 0.25)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div className="info-card-icon-wrap icon-cyan" style={{ marginBottom: 0, flexShrink: 0 }}>
                    <Cloud size={22} />
                  </div>
                  <div>
                    <span className="project-category-tag font-mono">
                      TRAINING &amp; COURSEWORK
                    </span>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
                      {trn.name}
                    </h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--accent-purple-light)', marginTop: '4px', fontWeight: 500 }}>
                      {trn.organization}
                    </div>
                  </div>
                </div>

                {trn.duration && (
                  <div className="glass-pill">
                    <Calendar size={14} color="#38bdf8" />
                    <span className="font-mono" style={{ color: '#fff' }}>{trn.duration}</span>
                  </div>
                )}
              </div>

              {Array.isArray(trn.highlights) && trn.highlights.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px', marginBottom: '22px' }}>
                  {trn.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.025)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <CheckCircle2 size={16} color="#38bdf8" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {Array.isArray(trn.topics) && trn.topics.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '18px' }}>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px' }}>
                    Topics &amp; Tools Explored
                  </div>
                  <StaggerContainer className="training-topics-wrap" staggerDelay={0.025}>
                    {trn.topics.map((topic, idx) => (
                      <StaggerItem key={idx}>
                        <span className="training-topic-chip font-mono">
                          {topic}
                        </span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              )}
            </Card3D>
          </ScrollReveal>
        ))}

        <CertificatePreviewModal
          certificate={selectedCertificate}
          isOpen={isCertViewerOpen}
          onClose={handleCloseCertViewer}
        />
      </div>
    </section>
  );
}
