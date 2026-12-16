import React from 'react';
import {
  GraduationCap,
  Calendar,
  MapPin,
  Sparkles,
  Compass,
  Globe,
  Cloud,
  Smartphone,
  Database
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedHeading from './AnimatedHeading';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ScrollReveal';
import Card3D from './Card3D';

export default function About() {
  const { portfolio } = usePortfolio();
  const { profile } = portfolio;

  const infoCards = [
    {
      id: 'education',
      label: 'Education',
      value: 'Diploma in IT',
      subtitle: profile.education_summary,
      icon: GraduationCap,
      accent: 'cyan'
    },
    {
      id: 'academic-status',
      label: 'Academic Status',
      value: `${profile.academic_year} (CGPA: ${profile.cgpa})`,
      subtitle: `Expected Graduation: ${profile.graduation_year}`,
      icon: Calendar,
      accent: 'purple'
    },
    {
      id: 'location',
      label: 'Location & Languages',
      value: profile.location,
      subtitle: Array.isArray(profile.languages) ? profile.languages.join(', ') : 'English, Hindi, Gujarati',
      icon: MapPin,
      accent: 'pink'
    },
    {
      id: 'availability',
      label: 'Availability',
      value: profile.availability_status,
      subtitle: 'Software Dev & IT Roles',
      icon: Sparkles,
      accent: 'emerald'
    }
  ];

  const focusAreas = [
    {
      id: 'web-seo',
      title: 'Web & SEO',
      description: 'Website structure, online presentation, keyword research, basic SEO, and content optimization.',
      icon: Globe,
      color: '#38bdf8'
    },
    {
      id: 'cloud-ai-training',
      title: 'Cloud & AI Training',
      description: 'Microsoft Azure, Azure AI Services, Generative AI, and Prompt Engineering.',
      icon: Cloud,
      color: '#a5b4fc'
    },
    {
      id: 'app-web-development',
      title: 'App & Web Development',
      description: 'Flutter, Dart, responsive interfaces, modern frontend development, and application development.',
      icon: Smartphone,
      color: '#38bdf8'
    },
    {
      id: 'database-ai-product-design',
      title: 'Database & AI Product Design',
      description: 'SQL, Supabase, database management, AI workflows, AI product design, and prompt engineering.',
      icon: Database,
      color: '#a5b4fc'
    }
  ];

  const paragraphs = Array.isArray(profile.about_paragraphs) ? profile.about_paragraphs : [];

  return (
    <section id="about" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          sectionNumber="01"
          tagIcon={Compass}
          tagLabel="Profile & Orientation"
          tagVariant="purple"
          titlePrefix="Curious Mind."
          titleHighlight="Builder's Mindset."
          highlightGradient="purple"
        />

        <div className="about-grid">
          <ScrollReveal direction="right" duration={0.6}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div style={{ marginTop: '36px', paddingTop: '28px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                CORE FOCUS AREAS //
              </div>

              <StaggerContainer
                className="focus-areas-grid"
                staggerDelay={0.07}
              >
                {focusAreas.map((area) => {
                  const AreaIcon = area.icon;
                  return (
                    <StaggerItem key={area.id} style={{ display: 'flex' }}>
                      <Card3D
                        className="glass-card"
                        maxTilt={3.5}
                        style={{
                          padding: '18px',
                          height: '100%',
                          width: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: area.color }}>
                          <AreaIcon size={18} style={{ flexShrink: 0 }} />
                          <span style={{ fontWeight: 600, fontSize: '0.92rem', lineHeight: '1.3' }}>{area.title}</span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                          {area.description}
                        </p>
                      </Card3D>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </ScrollReveal>

          <StaggerContainer className="info-cards-grid" staggerDelay={0.09}>
            {infoCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <StaggerItem key={card.id} style={{ display: 'flex' }}>
                  <Card3D className="info-card" maxTilt={3.5} style={{ height: '100%', width: '100%' }}>
                    <div>
                      <div className={`info-card-icon-wrap icon-${card.accent}`}>
                        <IconComponent size={22} />
                      </div>
                      <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                        {card.label}
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-white)', lineHeight: '1.3' }}>
                        {card.value}
                      </div>
                    </div>
                    <div style={{ marginTop: '16px', fontSize: '0.78rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                      {card.subtitle}
                    </div>
                  </Card3D>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
