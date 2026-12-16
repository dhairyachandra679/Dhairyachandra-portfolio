# ⚡ Dhairya Chandra — Futuristic Developer Portfolio

A production-ready, futuristic, and responsive personal developer portfolio website designed for **Dhairya Chandra**, an Information Technology undergraduate and aspiring software developer.

Built with **React + Vite**, featuring a cyber-minimalist dark aesthetic, ambient canvas constellations, glassmorphic HUD surfaces, animated interactive project modals, and 100% authentic academic and technical profiling.

---

## 🚀 Live Demo & Development Server

- **Local Development URL:** `http://localhost:3000`
- **Build Output Directory:** `dist/`
- **Deployment Target:** [Vercel](https://vercel.com)

---

## 🎨 Design System & Aesthetics

- **Theme:** Creative Futuristic Cyber-Minimalism
- **Color Palette:**
  - Background: Deep Midnight Obsidian (`#060813`, `#0a0e22`)
  - Primary Accent: Electric Purple (`#a855f7`, `#c084fc`)
  - Secondary Accent: Neon Cyan (`#00f2fe`, `#67e8f9`)
  - Highlight Accent: Soft Neon Pink (`#ec4899`, `#f472b6`)
  - Surface Glass: Translucent dark glassmorphism with dynamic ambient blur
- **Typography:**
  - Headings & Titles: `Space Grotesk`
  - Body & UI Text: `Outfit`
  - Status Indicators & Badges: `JetBrains Mono`
- **Motion & Accessibility:**
  - Ambient particle constellation canvas
  - Orbital rings and holographic HUD telemetry
  - Complete `prefers-reduced-motion` support for accessibility

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | Modular component-driven frontend architecture |
| **Vite 5** | Ultra-fast build tool and lightning HMR developer environment |
| **Lucide React** | Clean, accessible modern vector icon set |
| **CSS3 / CSS Grid & Flexbox** | Responsive fluid layout system and futuristic styling |
| **Canvas API** | Low-overhead background particle constellation |

---

## 📁 Project Architecture

```
dhairya-chandra-portfolio/
├── public/
│   ├── favicon.svg            # Custom neon DC monogram favicon
│   └── resume.pdf             # Verified resume placeholder (Drop your real PDF here)
├── src/
│   ├── assets/                # Static visual assets
│   ├── components/
│   │   ├── About.jsx          # "Curious Mind. Builder's Mindset" & 4 info cards
│   │   ├── Contact.jsx        # Validated contact form, direct channels, mailto fallback
│   │   ├── CyberBackground.jsx# Ambient glowing orbs & interactive particle constellation
│   │   ├── Education.jsx      # Academic timeline & core computer science coursework
│   │   ├── Footer.jsx         # DC brand, copyright, back to top, social links
│   │   ├── Hero.jsx           # Value proposition, interactive holographic monogram HUD
│   │   ├── Navbar.jsx         # Glass header, active section spy, mobile drawer
│   │   ├── Opportunities.jsx  # "Open to Opportunities" recruiter pitch & target roles
│   │   ├── ProjectCard.jsx    # Glassmorphism project cards with status badges
│   │   ├── ProjectModal.jsx   # Deep-dive interactive modal with problem/solution specs
│   │   ├── Projects.jsx       # "Ideas in Progress" category filters & cards grid
│   │   ├── ResumeModal.jsx    # Transparent instructions for updating your resume
│   │   └── Skills.jsx         # 6 categorized skill decks, search filter, authentic notes
│   ├── data/
│   │   ├── education.js       # University details, degree, and coursework
│   │   ├── opportunities.js   # Target internship roles & work modes
│   │   ├── personalInfo.js    # Name, bio, social links, email, resume settings
│   │   ├── projects.js        # AGRIscan AI, VYBE, MuscleUp, ServiceHub specifications
│   │   └── skills.js          # Categorized technical skills (editable without touching UI)
│   ├── styles/
│   │   ├── components.css     # Component-specific futuristic styling
│   │   └── global.css         # Theme variables, glassmorphism, buttons, animations
│   ├── App.jsx                # Root application layout
│   └── main.jsx               # Entry mount
├── index.html                 # SEO tags, OpenGraph, theme-color, Google Fonts
├── package.json               # Dependencies and scripts
├── vercel.json                # Vercel deployment and routing rules
└── vite.config.js             # Vite configuration
```

---

## 📋 Checklist: Personal Information to Replace

To tailor the portfolio to your exact details before public launch, simply open the files in `src/data/`:

| File | Field to Customize | Description |
| :--- | :--- | :--- |
| `src/data/personalInfo.js` | `collegePlaceholder` | Insert your official university or institute name |
| `src/data/personalInfo.js` | `graduationYearPlaceholder`| Insert your expected graduation year (e.g. `2027`) |
| `src/data/personalInfo.js` | `socialLinks.github.url` | Your actual GitHub profile URL |
| `src/data/personalInfo.js` | `socialLinks.linkedin.url` | Your actual LinkedIn profile URL |
| `src/data/personalInfo.js` | `socialLinks.email.address`| Your preferred email for recruiter inquiries |
| `src/data/personalInfo.js` | `resume.isAvailable` | Change to `true` after dropping your `resume.pdf` into `public/` |
| `src/data/projects.js` | `links.github` / `links.demo`| Add public repository links or deployed URLs as projects progress |
| `src/data/skills.js` | `skillsCategories` | Add, reorder, or update your technical tools and languages |

---

## 💻 Local Development Instructions

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm or yarn

### 2. Installation
Open your terminal in the project directory:
```bash
cd dhairya-chandra-portfolio
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. Changes will update live via Vite's Hot Module Replacement (HMR).

### 4. Test Production Build
```bash
npm run build
npm run preview
```
This will compile production assets to `dist/` and serve them locally to confirm zero build errors.

---

## 🐙 Uploading to GitHub

Follow these steps to push this project to your GitHub account:

1. **Initialize Git repository (if not already done):**
   ```bash
   git init
   git add .
   git commit -m "feat: initial futuristic developer portfolio for Dhairya Chandra"
   ```

2. **Create a new repository on GitHub:**
   - Go to [github.com/new](https://github.com/new)
   - Name the repository: `dhairya-chandra-portfolio` (or `portfolio`)
   - Keep it **Public**
   - Do **NOT** initialize with a README, .gitignore, or license (these are already present)

3. **Link and push your local code:**
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/dhairya-chandra-portfolio.git
   git push -u origin main
   ```

---

## ▲ Deploying to Vercel (1-Click Deployment)

This repository includes a pre-configured `vercel.json` optimized for Vite:

### Option A: Via the Vercel Web Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New..."** -> **"Project"**.
3. Select your `dhairya-chandra-portfolio` repository and click **"Import"**.
4. Vercel will automatically detect **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**. Your website will be live worldwide with free SSL in less than 60 seconds!

### Option B: Via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the interactive prompts to deploy directly from your terminal.

---

## 🛡️ License

Created with pride for Dhairya Chandra. Free to customize and distribute for your personal portfolio.


---

## 🔐 Private Admin CMS & Supabase Backend Setup

This portfolio includes a mobile-responsive private Admin Panel at `/admin/login` powered by **Supabase** (Auth, PostgreSQL + RLS, and Storage).

### 1. Create a Supabase Project & Configure `.env`
1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   *(Never expose your Supabase `service_role` key in frontend code or `.env`.)*

### 2. Run SQL Migrations & Seed Data
In the **Supabase Dashboard → SQL Editor**:
1. Run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) to create all 12 tables (`admin_users`, `profiles`, `projects`, `skills`, `certificates`, `documents`, `education`, `achievements`, `training`, `social_links`, `activity_logs`), `is_admin()` helper, RLS policies, and the 4 Storage buckets (`certificates`, `documents`, `project-images`, `profile-images`).
2. Run [`supabase/seed.sql`](supabase/seed.sql) to populate your initial resume-aligned portfolio content.

### 3. Create Your Authorized Admin Account
1. In **Supabase Dashboard → Authentication → Users**, click **Add user** (e.g., `dhairyachandra9@gmail.com`) and set a strong password.
2. Copy the newly created user's **UUID** (`id`), then run in SQL Editor:
   ```sql
   INSERT INTO public.admin_users (user_id, email, full_name, role, is_active)
   VALUES ('PASTE_USER_UUID_HERE', 'dhairyachandra9@gmail.com', 'Dhairya Chandra', 'admin', true);
   ```
3. Visit `/admin/login` and sign in! Any user not listed in `public.admin_users` with `role = 'admin'` and `is_active = true` is rejected.

### 4. Vercel Environment Variables
When deploying to Vercel, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables** before deploying.
