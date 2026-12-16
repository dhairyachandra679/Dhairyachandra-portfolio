/**
 * FALLBACK PORTFOLIO CONFIGURATION
 * Used seamlessly when Supabase environment variables are not yet configured,
 * and as initial defaults for the PortfolioContext.
 */

import { personalInfo } from './personalInfo';
import { projects } from './projects';
import { skillsCategories } from './skills';
import { educationData } from './education';
import { certificates } from './certificates';

export const defaultPortfolioConfig = {
  profile: {
    full_name: personalInfo.name,
    designation: personalInfo.title,
    short_title: personalInfo.shortTitle,
    headline: personalInfo.headline,
    subheadline: personalInfo.subheadline,
    about_paragraphs: personalInfo.aboutParagraphs,
    monogram: personalInfo.initials,
    profile_image_url: null,
    location: personalInfo.location,
    email: personalInfo.socialLinks.email.address,
    phone: personalInfo.phone,
    availability_status: personalInfo.availability.status,
    education_summary: `${personalInfo.degree} • ${personalInfo.college}`,
    cgpa: personalInfo.cgpa,
    graduation_year: personalInfo.graduationYear,
    academic_year: personalInfo.academicStatus,
    languages: personalInfo.languages
  },
  projects: projects.map((p, idx) => ({
    id: p.id,
    slug: p.id,
    name: p.name,
    subtitle: p.subtitle,
    category: p.category,
    category_slug: p.categorySlug,
    status: p.status,
    badge_color: p.badgeColor,
    short_description: p.shortDescription,
    full_description: p.fullDescription,
    features: p.features,
    technologies: p.technologies,
    image_url: p.imageUrl || null,
    screenshots: p.screenshots || [],
    github_url: p.links?.github || null,
    demo_url: p.links?.demo || null,
    display_order: idx + 1,
    is_featured: Boolean(p.isFeatured),
    is_published: true,
    statusMessage: p.links?.statusMessage || ''
  })),
  skills: skillsCategories.flatMap((cat) =>
    cat.skills.map((s, sIdx) => ({
      id: `${cat.id}-${sIdx}`,
      name: s.name,
      category: cat.title === 'Digital Marketing & SEO' ? 'Digital Marketing' :
                cat.title === 'Artificial Intelligence' ? 'AI' :
                cat.title === 'Web Knowledge' ? 'Web' : 'Professional',
      tag: s.tag,
      description: s.description,
      icon: cat.icon,
      display_order: sIdx + 1,
      is_published: true
    }))
  ),
  certificates: certificates.map((c, idx) => ({
    id: c.id,
    title: c.title,
    organization: c.organization,
    issue_date: c.issueDate || '',
    description: '',
    type: c.type,
    status: c.isAvailable ? 'Published' : 'Coming Soon',
    file_path: c.filePath,
    mime_type: c.mimeType || 'application/pdf',
    storage_path: null,
    is_published: true,
    isAvailable: c.isAvailable,
    display_order: idx + 1
  })),
  education: educationData.entries.map((e, idx) => ({
    id: e.id,
    level: e.level,
    degree: e.degree,
    institution: e.institution,
    branch: e.id === 'diploma-it' ? 'Information Technology' : 'General',
    academic_year: e.status,
    metric_label: e.metricLabel,
    metric_value: e.metricValue,
    graduation_year: e.timeline.replace('Expected Graduation: ', ''),
    description: '',
    display_order: idx + 1,
    is_published: true
  })),
  achievements: [
    {
      id: 'servicehub-rank',
      title: educationData.achievement.title,
      organization: educationData.achievement.venue,
      achievement_date: '2026',
      description: educationData.achievement.description,
      is_published: true,
      display_order: 1
    }
  ],
  training: [
    {
      id: 'azure-training-item',
      name: educationData.training.title,
      organization: `${educationData.training.provider} (${educationData.training.executionPartner})`,
      duration: educationData.training.date,
      description: educationData.training.highlights[0],
      highlights: educationData.training.highlights,
      topics: educationData.training.topics,
      is_published: true,
      display_order: 1
    }
  ],
  socialLinks: {
    email: personalInfo.socialLinks.email.address,
    linkedin_url: personalInfo.socialLinks.linkedin.url,
    github_url: personalInfo.socialLinks.github.url,
    phone: personalInfo.phone,
    location: personalInfo.location,
    contact_description:
      'Seeking Software Developer and IT internship opportunities. Reach out directly via email, LinkedIn, GitHub, or phone.',
    resume_url: personalInfo.resume.filePath
  }
};
