-- ============================================================================
-- DHAIRYA CHANDRA PORTFOLIO - INITIAL AUTHORITATIVE SEED DATA
-- ============================================================================
-- Run this AFTER 001_initial_schema.sql in Supabase SQL Editor.
-- To grant yourself admin access, replace 'YOUR_AUTH_USER_UUID' below with
-- your actual Supabase Auth user UUID from Authentication -> Users:
--
-- INSERT INTO public.admin_users (user_id, email, full_name, role, is_active)
-- VALUES ('YOUR_AUTH_USER_UUID', 'dhairyachandra9@gmail.com', 'Dhairya Chandra', 'admin', true);
-- ============================================================================

-- 1. Profile
INSERT INTO public.profiles (
  full_name, designation, short_title, headline, subheadline,
  about_paragraphs, monogram, location, email, phone,
  availability_status, education_summary, cgpa, graduation_year, academic_year, is_published
) VALUES (
  'Dhairya Chandra',
  'Information Technology Student | Software Development & IT Internship Applicant',
  'Information Technology Student',
  'Building digital experiences that move ideas forward.',
  'Information Technology diploma student at Government Polytechnic, Rajkot, seeking Software Developer and IT internship opportunities. Interested in building practical digital solutions and gaining industry experience through individual and team-based projects.',
  '[
    "I''m a third-year Information Technology diploma student at Government Polytechnic, Rajkot, seeking Software Developer and IT internship opportunities.",
    "I''m interested in building practical digital solutions and gaining industry experience through individual and team-based projects—from hyperlocal marketplaces and music streaming concepts to live web presentation and SEO.",
    "Alongside my diploma studies, I''ve completed Microsoft Cloud Computing & Azure training (with CloudThat) and earned National-Level 2nd Rank recognition for the ServiceHub project at Gardi Vidyapith, Rajkot."
  ]'::jsonb,
  'DC',
  'Jamnagar, Gujarat, India',
  'dhairyachandra9@gmail.com',
  '7984827627',
  'Available for Internships',
  'Diploma in Information Technology • Government Polytechnic, Rajkot',
  '7.50',
  '2027',
  'Third Year',
  TRUE
);

-- 2. Projects (Exact 5 ordered projects: ServiceHub, AGRIscan AI, VYBE, MarketMind AI, TuneMotion)
INSERT INTO public.projects (
  slug, name, subtitle, category, category_slug, status, badge_color,
  short_description, full_description, features, technologies, demo_url, display_order, is_featured, is_published
) VALUES
(
  'servicehub',
  'ServiceHub',
  'Hyperlocal Service & Product Marketplace',
  'Marketplace / Team Project',
  'marketplace',
  'National-Level 2nd Rank',
  'cyan',
  'A marketplace concept connecting customers with local service providers and nearby shops.',
  'ServiceHub is a hyperlocal service and product marketplace concept designed to connect customers with local service providers and nearby shops. Recognized with National-Level 2nd Rank at Gardi Vidyapith, Rajkot.',
  '["Connects customers with local service providers", "Connects customers with nearby shops", "National-Level 2nd Rank recognition at Gardi Vidyapith, Rajkot"]'::jsonb,
  '["Hyperlocal Marketplace", "Service Providers", "Nearby Shops", "Team Project"]'::jsonb,
  NULL,
  1,
  TRUE,
  TRUE
),
(
  'agriscan-ai',
  'AGRIscan AI',
  'AI-Based Agriculture Project',
  'AI / Agriculture',
  'ai',
  'Project Concept',
  'emerald',
  'An AI-based agriculture project concept designed to explore crop-related insights and support smarter agricultural decisions.',
  'AGRIscan AI is an AI-based agriculture project concept focused on helping users explore crop-related insights and support smarter agricultural decisions through an intuitive, AI-assisted workflow.',
  '["AI-assisted crop insight exploration", "Decision support workflow for agriculture", "Clean, user-centered interface concept"]'::jsonb,
  '["Artificial Intelligence", "Agriculture Tech", "Prompt & AI Workflows", "Decision Support"]'::jsonb,
  NULL,
  2,
  FALSE,
  TRUE
),
(
  'vybe',
  'VYBE',
  'Music Streaming Application',
  'Music / Application Concept',
  'concept',
  'Application Concept',
  'purple',
  'A music streaming application concept featuring playlists, music discovery and user accounts.',
  'VYBE is a music streaming application concept focused on delivering an intuitive listening experience built around playlists, music discovery, and user accounts.',
  '["Playlists organization and management", "Music discovery experience", "User accounts support"]'::jsonb,
  '["Music Streaming Concept", "Playlists", "Music Discovery", "User Accounts"]'::jsonb,
  NULL,
  3,
  FALSE,
  TRUE
),
(
  'marketmind-ai',
  'MarketMind AI',
  'AI-Powered Digital Marketing Platform',
  'AI / Digital Marketing',
  'ai',
  'In Development',
  'cyan',
  'An AI-powered digital marketing platform designed to assist with SEO analysis, keyword research, content optimization, and marketing workflows.',
  'MarketMind AI is an AI-powered digital marketing platform currently in development, built to assist with SEO analysis, keyword research, content optimization, and streamlined marketing workflows.',
  '["SEO analysis workflow", "Keyword research assistance", "Content optimization support", "Marketing workflow concepts"]'::jsonb,
  '["Artificial Intelligence", "SEO Analysis", "Keyword Research", "Content Optimization"]'::jsonb,
  NULL,
  4,
  FALSE,
  TRUE
),
(
  'tunemotion',
  'TuneMotion',
  'Music-Video Generation Application',
  'Audio / Visual AI Concept',
  'concept',
  'In Development',
  'pink',
  'A music-video generation application concept that transforms uploaded audio into rhythm-based visual videos with customizable styles and effects.',
  'TuneMotion is a music-video generation application concept currently in development, designed to transform uploaded audio into rhythm-based visual videos with customizable styles and effects.',
  '["Audio upload to visual transformation", "Rhythm-based visual synchronization", "Customizable styles and visual effects"]'::jsonb,
  '["Audio-to-Video Concept", "Rhythm Sync", "Visual Styles", "Customizable Effects"]'::jsonb,
  NULL,
  5,
  FALSE,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 3. Skills (No invented percentages)
INSERT INTO public.skills (name, category, tag, description, icon, display_order, is_published) VALUES
('Basic Artificial Intelligence Knowledge', 'AI', 'Foundation', 'Core understanding of AI concepts, applications, and workflows.', 'Cpu', 1, TRUE),
('Prompt Engineering', 'AI', 'Applied', 'Structuring clear, effective prompts for AI tools and chatbots.', 'Sparkles', 2, TRUE),
('Basic SEO', 'Digital Marketing', 'Applied', 'Exploring website visibility improvements through SEO practices.', 'Search', 1, TRUE),
('Keyword Research', 'Digital Marketing', 'Exploring', 'Identifying relevant search terms to align content with user intent.', 'Search', 2, TRUE),
('Content Optimization', 'Digital Marketing', 'Core', 'Structuring page content for readability and search discoverability.', 'FileText', 3, TRUE),
('Website Structure', 'Web', 'Applied', 'Practical exposure to website hierarchy, navigation, and online presentation.', 'Layout', 1, TRUE),
('Communication', 'Professional', 'Core', 'Clear written and verbal communication in team settings.', 'Users', 1, TRUE),
('Teamwork', 'Professional', 'Core', 'Collaborating effectively across individual and team-based projects.', 'Users', 2, TRUE),
('Project Coordination', 'Professional', 'Applied', 'Organizing project milestones and team contributions smoothly.', 'Layers', 3, TRUE),
('Quick Learning', 'Professional', 'Core', 'Picking up new concepts and tools rapidly.', 'Zap', 4, TRUE),
('Problem Solving', 'Professional', 'Core', 'Analyzing challenges and building practical solutions.', 'Target', 5, TRUE);

-- 4. Certificates (Existing order preserved; Scaler × Flow added before Udemy; Udemy placed last)
INSERT INTO public.certificates (title, organization, issue_date, description, type, status, file_path, display_order, is_published) VALUES
('Gardi Innovision 2026 – Runner-Up', 'B.H. Gardi College of Engineering & Technology', '17 October 2026', 'Runner-Up at Gardi Innovision 2026 – National-Level Project Fair for Diploma Engineers.', 'achievement', 'Published', '/certificates/gardi-innovision-2026-runner-up.jpg', 1, TRUE),
('Microsoft Azure / CloudThat Training', 'Microsoft (Execution Partner: CloudThat)', 'June 2026', 'Completed 60 hours of Skill Based Trainings under Microsoft Data & AI Internship Program 2026.', 'training', 'Published', '/certificates/azure-training.pdf', 2, TRUE),
('Introduction to Semiconductors', 'Intel, India Semiconductor Mission, Ministry of Electronics and Information Technology', 'December 16, 2026', '', 'certification', 'Published', '/certificates/introduction-to-semiconductors.pdf', 3, TRUE),
('Certificate of Participation – India Runs on Voice Grand Finale', 'Scaler × Flow', '13 December 2026', '', 'certification', 'Published', '/certificates/scaler-flow-participation.pdf', 4, TRUE),
('Udemy – Product AI Design', 'Udemy', 'Completed', 'Completed certification course focused on Product AI Design.', 'certification', 'Coming Soon', '/certificates/product-ai-design.pdf', 5, TRUE);

-- 5. Documents (Initial public Resume pointing to /resume.pdf)
INSERT INTO public.documents (title, description, category, file_name, file_path, mime_type, version, is_active_resume, is_published) VALUES
('Dhairya Chandra Resume (CV)', 'Official resume for Software Development & IT internship applications.', 'Resume', 'Dhairya_Chandra_Resume.pdf', '/resume.pdf', 'application/pdf', 1, TRUE, TRUE);

-- 6. Education
INSERT INTO public.education (level, degree, institution, branch, academic_year, metric_label, metric_value, graduation_year, description, display_order, is_published) VALUES
('Diploma', 'Diploma in Information Technology', 'Government Polytechnic, Rajkot', 'Information Technology', 'Third Year', 'CGPA', '7.50', '2027', 'Information Technology diploma student focusing on practical digital solutions and team-based projects.', 1, TRUE),
('SSC (Class 10)', 'Secondary School Certificate (SSC)', 'Shri L.G Haria School, Jamnagar', 'General', 'Completed', 'Percentage', '68%', 'Class 10', 'Completed secondary school education in Jamnagar.', 2, TRUE);

-- 7. Achievements
INSERT INTO public.achievements (title, organization, achievement_date, description, display_order, is_published) VALUES
('National-Level 2nd Rank – ServiceHub Project', 'Gardi Vidyapith, Rajkot', '2026', 'Received a certificate of recognition for the team''s National-Level 2nd Rank achievement with the ServiceHub project.', 1, TRUE);

-- 8. Training
INSERT INTO public.training (name, organization, duration, description, highlights, topics, display_order, is_published) VALUES
(
  'Cloud Computing & Azure Training',
  'Microsoft (Execution Partner: CloudThat)',
  'June 2026 (60 Hours)',
  'Completed practical training in Cloud Computing and Microsoft Azure under the Microsoft Data & AI Internship Program.',
  '["Completed practical training in Cloud Computing and Microsoft Azure.", "Learned Azure AI Services, Machine Learning and Generative AI.", "Gained exposure to Azure Portal, Microsoft Foundry, Google Colab and Basic Python.", "Explored AI Chatbots, Computer Vision and Power BI."]'::jsonb,
  '["Cloud Computing", "Microsoft Azure", "Azure AI Services", "Machine Learning", "Generative AI", "Azure Portal", "Microsoft Foundry", "Google Colab", "Basic Python", "AI Chatbots", "Computer Vision", "Power BI"]'::jsonb,
  1,
  TRUE
);

-- 9. Social Links & Contact Settings
INSERT INTO public.social_links (email, linkedin_url, github_url, phone, location, contact_description, resume_url, is_published) VALUES
(
  'dhairyachandra9@gmail.com',
  'https://www.linkedin.com/in/dhairya-chandra-371820352/',
  'https://github.com/dhairyachandra679',
  '7984827627',
  'Jamnagar, Gujarat, India',
  'Seeking Software Developer and IT internship opportunities. Reach out directly via email, LinkedIn, GitHub, or phone.',
  '/resume.pdf',
  TRUE
);
