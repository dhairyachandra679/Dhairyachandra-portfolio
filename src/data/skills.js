/**
 * SKILLS CONFIGURATION FILE
 * Authoritative source: Dhairya Chandra's uploaded PDF Resume
 * Only resume-listed skills are displayed, organized into 4 clear categories.
 */

export const skillsCategories = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    description: "Foundational AI understanding and effective prompt design.",
    icon: "Cpu",
    accent: "cyan",
    skills: [
      {
        name: "Basic Knowledge of Artificial Intelligence (AI)",
        tag: "Foundation",
        description: "Core understanding of AI concepts, applications, and workflows."
      },
      {
        name: "Prompt Engineering",
        tag: "Applied",
        description: "Structuring clear, effective prompts for AI tools and chatbots."
      }
    ]
  },
  {
    id: "seo",
    title: "Digital Marketing & SEO",
    description: "Improving website visibility, content quality, and search relevance.",
    icon: "Search",
    accent: "purple",
    skills: [
      {
        name: "Basic Search Engine Optimization (SEO)",
        tag: "Applied",
        description: "Exploring website visibility improvements through SEO practices."
      },
      {
        name: "Basic Content Optimization Knowledge",
        tag: "Core",
        description: "Structuring page content for readability and search discoverability."
      },
      {
        name: "Interest in Keyword Research",
        tag: "Exploring",
        description: "Identifying relevant search terms to align content with user intent."
      }
    ]
  },
  {
    id: "web",
    title: "Web Knowledge",
    description: "Practical exposure to building and organizing web projects.",
    icon: "Layout",
    accent: "pink",
    skills: [
      {
        name: "Understanding of Website Structure",
        tag: "Applied",
        description: "Practical exposure to website hierarchy, navigation, and online presentation."
      }
    ]
  },
  {
    id: "professional",
    title: "Professional Skills",
    description: "Collaboration, coordination, and adaptability in team environments.",
    icon: "Users",
    accent: "emerald",
    skills: [
      {
        name: "Communication and Teamwork",
        tag: "Core",
        description: "Collaborating effectively across individual and team-based projects."
      },
      {
        name: "Project Coordination",
        tag: "Applied",
        description: "Organizing project milestones and team contributions smoothly."
      },
      {
        name: "Quick Learning and Problem Solving",
        tag: "Core",
        description: "Picking up new concepts rapidly and working through challenges."
      }
    ]
  }
];

export const skillsNotice = {
  title: "Grounded in Real Experience",
  text: "Every skill listed above reflects my actual resume—combining my Information Technology diploma studies, hands-on website and team project work, and Microsoft Cloud & AI training."
};
