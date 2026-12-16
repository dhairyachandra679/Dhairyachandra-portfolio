/**
 * PROJECTS DATA CONFIGURATION
 * Exact ordered list:
 * 1. ServiceHub (Featured Project)
 * 2. AGRIscan AI
 * 3. VYBE
 * 4. MarketMind AI (In Development)
 * 5. TuneMotion (In Development)
 */

export const projects = [
  {
    id: "servicehub",
    name: "ServiceHub",
    subtitle: "Hyperlocal Service & Product Marketplace",
    category: "Marketplace / Team Project",
    categorySlug: "marketplace",
    status: "National-Level 2nd Rank",
    badgeColor: "cyan",
    isFeatured: true,
    shortDescription:
      "A marketplace concept connecting customers with local service providers and nearby shops.",
    fullDescription:
      "ServiceHub is a hyperlocal service and product marketplace concept designed to connect customers with local service providers and nearby shops. Recognized with National-Level 2nd Rank at Gardi Vidyapith, Rajkot.",
    features: [
      "Connects customers with local service providers",
      "Connects customers with nearby shops",
      "National-Level 2nd Rank recognition at Gardi Vidyapith, Rajkot"
    ],
    technologies: [
      "Hyperlocal Marketplace",
      "Service Providers",
      "Nearby Shops",
      "Team Project"
    ],
    imageUrl: null,
    screenshots: [],
    links: {
      github: null,
      demo: null,
      statusMessage: "Featured project — National-Level 2nd Rank at Gardi Vidyapith, Rajkot"
    }
  },
  {
    id: "agriscan-ai",
    name: "AGRIscan AI",
    subtitle: "AI-Based Agriculture Project",
    category: "AI / Agriculture",
    categorySlug: "ai",
    status: "Project Concept",
    badgeColor: "emerald",
    isFeatured: false,
    shortDescription:
      "An AI-based agriculture project concept designed to explore crop-related insights and support smarter agricultural decisions.",
    fullDescription:
      "AGRIscan AI is an AI-based agriculture project concept focused on helping users explore crop-related insights and support smarter agricultural decisions through an intuitive, AI-assisted workflow.",
    features: [
      "AI-assisted crop insight exploration",
      "Decision support workflow for agriculture",
      "Clean, user-centered interface concept"
    ],
    technologies: [
      "Artificial Intelligence",
      "Agriculture Tech",
      "Prompt & AI Workflows",
      "Decision Support"
    ],
    imageUrl: null,
    screenshots: [],
    links: {
      github: null,
      demo: null,
      statusMessage: "Project concept — no public repository or live deployment"
    }
  },
  {
    id: "vybe",
    name: "VYBE",
    subtitle: "Music Streaming Application",
    category: "Music / Application Concept",
    categorySlug: "concept",
    status: "Application Concept",
    badgeColor: "purple",
    isFeatured: false,
    shortDescription:
      "A music streaming application concept featuring playlists, music discovery and user accounts.",
    fullDescription:
      "VYBE is a music streaming application concept focused on delivering an intuitive listening experience built around playlists, music discovery, and user accounts.",
    features: [
      "Playlists organization and management",
      "Music discovery experience",
      "User accounts support"
    ],
    technologies: [
      "Music Streaming Concept",
      "Playlists",
      "Music Discovery",
      "User Accounts"
    ],
    imageUrl: null,
    screenshots: [],
    links: {
      github: null,
      demo: null,
      statusMessage: "Application concept from resume — no public repository or live deployment"
    }
  },
  {
    id: "marketmind-ai",
    name: "MarketMind AI",
    subtitle: "AI-Powered Digital Marketing Platform",
    category: "AI / Digital Marketing",
    categorySlug: "ai",
    status: "In Development",
    badgeColor: "cyan",
    isFeatured: false,
    shortDescription:
      "An AI-powered digital marketing platform designed to assist with SEO analysis, keyword research, content optimization, and marketing workflows.",
    fullDescription:
      "MarketMind AI is an AI-powered digital marketing platform currently in development, built to assist with SEO analysis, keyword research, content optimization, and streamlined marketing workflows.",
    features: [
      "SEO analysis workflow",
      "Keyword research assistance",
      "Content optimization support",
      "Marketing workflow concepts"
    ],
    technologies: [
      "Artificial Intelligence",
      "SEO Analysis",
      "Keyword Research",
      "Content Optimization"
    ],
    imageUrl: null,
    screenshots: [],
    links: {
      github: null,
      demo: null,
      statusMessage: "In Development — no public repository or live deployment yet"
    }
  },
  {
    id: "tunemotion",
    name: "TuneMotion",
    subtitle: "Music-Video Generation Application",
    category: "Audio / Visual Concept",
    categorySlug: "concept",
    status: "In Development",
    badgeColor: "pink",
    isFeatured: false,
    shortDescription:
      "A music-video generation application concept that transforms uploaded audio into rhythm-based visual videos with customizable styles and effects.",
    fullDescription:
      "TuneMotion is a music-video generation application concept currently in development, designed to transform uploaded audio into rhythm-based visual videos with customizable styles and effects.",
    features: [
      "Audio upload to visual transformation",
      "Rhythm-based visual synchronization",
      "Customizable styles and visual effects"
    ],
    technologies: [
      "Audio-to-Video Concept",
      "Rhythm Sync",
      "Visual Styles",
      "Customizable Effects"
    ],
    imageUrl: null,
    screenshots: [],
    links: {
      github: null,
      demo: null,
      statusMessage: "In Development — no public repository or live deployment yet"
    }
  }
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "marketplace", label: "Featured & Marketplace" },
  { id: "ai", label: "AI & Marketing" },
  { id: "concept", label: "Audio & Visual Concepts" }
];
