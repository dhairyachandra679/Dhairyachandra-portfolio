import React, { useState, useMemo } from 'react';
import {
  Layout,
  Cpu,
  Search,
  Sparkles,
  Info,
  Users
} from 'lucide-react';
import { skillsNotice } from '../data/skills';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedHeading from './AnimatedHeading';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ScrollReveal';
import Card3D from './Card3D';

const categoryMeta = {
  AI: { icon: Cpu, accent: 'cyan', description: 'Foundational AI understanding and effective prompt design.' },
  'Digital Marketing': { icon: Search, accent: 'purple', description: 'Improving website visibility, content quality, and search relevance.' },
  Web: { icon: Layout, accent: 'pink', description: 'Practical exposure to building and organizing web projects.' },
  Professional: { icon: Users, accent: 'emerald', description: 'Collaboration, coordination, and adaptability in team environments.' }
};

export default function Skills() {
  const { portfolio } = usePortfolio();
  const [searchTerm, setSearchTerm] = useState('');

  const groupedCategories = useMemo(() => {
    const groups = new Map();
    (portfolio.skills || [])
      .filter((s) => s.is_published !== false)
      .forEach((skill) => {
        const cat = skill.category || 'Other';
        if (!groups.has(cat)) {
          const meta = categoryMeta[cat] || { icon: Cpu, accent: 'cyan', description: 'Technical and professional capabilities.' };
          groups.set(cat, {
            id: cat.toLowerCase().replace(/\s+/g, '-'),
            title: cat,
            description: meta.description,
            icon: meta.icon,
            accent: meta.accent,
            skills: []
          });
        }
        groups.get(cat).skills.push(skill);
      });
    return Array.from(groups.values());
  }, [portfolio.skills]);

  return (
    <section id="skills" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          tagIcon={Cpu}
          tagLabel="Technical & Professional Skills"
          tagVariant="purple"
          titlePrefix="Skills &"
          titleHighlight="Capabilities."
          highlightGradient="purple"
          description="Organized across AI, Digital Marketing, Web, and Professional skills as documented in my resume."
        />

        <ScrollReveal direction="up" delay={0.1}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
              <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Filter skills (e.g. SEO, AI, Teamwork)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '42px', fontSize: '0.88rem' }}
              />
            </div>

            <div className="glass-pill" style={{ fontSize: '0.8rem' }}>
              <Sparkles size={14} color="#a5b4fc" />
              <span>{groupedCategories.length} Skill Categories</span>
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer className="skills-categories-grid skills-grid-two-col" staggerDelay={0.08}>
          {groupedCategories.map((category) => {
            const IconComponent = category.icon || Cpu;

            const visibleSkills = category.skills.filter(s =>
              s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              (s.tag || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
              (s.description || '').toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (visibleSkills.length === 0 && searchTerm) return null;

            return (
              <StaggerItem key={category.id} style={{ display: 'flex' }}>
                <Card3D className="skill-category-card" maxTilt={3} style={{ width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: category.accent === 'cyan' ? 'rgba(56, 189, 248, 0.1)' :
                                    category.accent === 'purple' ? 'rgba(129, 140, 248, 0.1)' :
                                    category.accent === 'emerald' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(244, 114, 182, 0.1)',
                        border: `1px solid ${
                          category.accent === 'cyan' ? 'rgba(56, 189, 248, 0.25)' :
                          category.accent === 'purple' ? 'rgba(129, 140, 248, 0.25)' :
                          category.accent === 'emerald' ? 'rgba(52, 211, 153, 0.25)' : 'rgba(244, 114, 182, 0.25)'
                        }`,
                        color: category.accent === 'cyan' ? '#38bdf8' :
                               category.accent === 'purple' ? '#a5b4fc' :
                               category.accent === 'emerald' ? '#34d399' : '#f472b6'
                      }}
                    >
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 600, color: 'var(--text-white)' }}>
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    {category.description}
                  </p>

                  <div className="skill-items-list">
                    {visibleSkills.map((skill, sIdx) => (
                      <div key={skill.id || sIdx} className="skill-badge-row">
                        <div style={{ paddingRight: '10px' }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                            {skill.name}
                          </div>
                          {skill.description && (
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                              {skill.description}
                            </div>
                          )}
                        </div>
                        {skill.tag && (
                          <span
                            className="font-mono"
                            style={{
                              fontSize: '0.7rem',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.04)',
                              border: '1px solid var(--border-subtle)',
                              color: 'var(--text-secondary)',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {skill.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Card3D>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal direction="up" delay={0.12}>
          <div style={{ marginTop: '28px', padding: '18px 22px', borderRadius: '14px', background: 'rgba(129, 140, 248, 0.05)', border: '1px solid rgba(129, 140, 248, 0.2)', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <Info size={19} color="#a5b4fc" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e0e7ff', marginBottom: '4px' }}>
                {skillsNotice.title}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {skillsNotice.text}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
