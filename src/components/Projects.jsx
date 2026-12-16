import React, { useState } from 'react';
import { FolderGit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { projectCategories } from '../data/projects';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectCard3D from './ProjectCard3D';
import ProjectModal from './ProjectModal';
import AnimatedHeading from './AnimatedHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Projects() {
  const { portfolio } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  // Normalize Supabase or fallback project shape & enforce featured-first ordering
  const normalizedProjects = (portfolio.projects || [])
    .filter((p) => p.is_published !== false)
    .map((p) => ({
      id: p.slug || p.id,
      name: p.name,
      subtitle: p.subtitle,
      category: p.category,
      categorySlug: p.category_slug || p.categorySlug || 'concept',
      status: p.status,
      badgeColor: p.badge_color || p.badgeColor || 'cyan',
      isFeatured: Boolean(p.is_featured ?? p.isFeatured),
      displayOrder: Number(p.display_order ?? 99),
      shortDescription: p.short_description || p.shortDescription,
      fullDescription: p.full_description || p.fullDescription,
      features: Array.isArray(p.features) ? p.features : [],
      technologies: Array.isArray(p.technologies) ? p.technologies : [],
      imageUrl: p.image_url || p.imageUrl || null,
      screenshots: Array.isArray(p.screenshots) ? p.screenshots : [],
      links: {
        github: p.github_url || p.links?.github || null,
        demo: p.demo_url || p.links?.demo || null,
        statusMessage:
          p.statusMessage ||
          (p.demo_url ? `Live website: ${p.demo_url}` : `${p.status} — managed via portfolio CMS`)
      }
    }))
    .sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return a.displayOrder - b.displayOrder;
    });

  const filteredProjects = selectedCategory === 'all'
    ? normalizedProjects
    : normalizedProjects.filter(p => p.categorySlug === selectedCategory);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsProjectModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsProjectModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="section-wrapper">
      <div className="section-container">
        <AnimatedHeading
          sectionNumber="02"
          tagIcon={FolderGit2}
          tagLabel="Featured & Active Concepts"
          tagVariant="cyan"
          titlePrefix="Projects &"
          titleHighlight="Concepts."
          highlightGradient="cyan"
          description="Highlighting ServiceHub alongside AI, audio, and digital marketing concepts including AGRIscan AI, VYBE, MarketMind AI, and TuneMotion."
        />

        <div className="projects-filter-bar">
          {projectCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                data-cursor="button"
                style={{ position: 'relative' }}
              >
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    className="filter-active-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={idx}
              onViewDetails={handleOpenProject}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          isOpen={isProjectModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
}
