import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';

// Public Portfolio Components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import InteractiveBackground from './components/InteractiveBackground';
import { PageTransition, SectionTransitionOverlay } from './components/PageTransition';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import AchievementsTraining from './components/AchievementsTraining';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Admin Components & Pages
import ProtectedRoute from './admin/components/ProtectedRoute';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import CertificateManager from './admin/pages/CertificateManager';
import DocumentManager from './admin/pages/DocumentManager';
import SkillsManager from './admin/pages/SkillsManager';
import ProjectManager from './admin/pages/ProjectManager';
import EducationManager from './admin/pages/EducationManager';
import AchievementManager from './admin/pages/AchievementManager';
import ProfileManager from './admin/pages/ProfileManager';
import AdminSettings from './admin/pages/AdminSettings';

function PublicPortfolio() {
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSectionNavigate = () => {
    setIsNavigating(true);
    setTimeout(() => setIsNavigating(false), 380);
  };

  return (
    <div className="relative min-h-screen text-slate-100 bg-[#060813]">
      <Preloader />
      <CustomCursor />
      <InteractiveBackground />
      <SectionTransitionOverlay isTransitioning={isNavigating} />
      <Navbar onSectionNavigate={handleSectionNavigate} />

      <PageTransition transitionKey="portfolio-main">
        <main id="main-content">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Education />
          <AchievementsTraining />
          <Contact />
        </main>
        <Footer />
      </PageTransition>
    </div>
  );
}

function ScrollManager() {
  const { pathname } = useLocation();

  // Disable browser scroll restoration on initial mount / page refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.documentElement.style.scrollBehavior = prevBehavior;
  }, []);

  // Scroll to top when navigating to a new route path
  useEffect(() => {
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.style.scrollBehavior = prevBehavior;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AuthProvider>
        <PortfolioProvider>
          <Routes>
            {/* Public Portfolio */}
            <Route path="/" element={<PublicPortfolio />} />

            {/* Admin Authentication */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/certificates" element={<CertificateManager />} />
              <Route path="/admin/documents" element={<DocumentManager />} />
              <Route path="/admin/skills" element={<SkillsManager />} />
              <Route path="/admin/projects" element={<ProjectManager />} />
              <Route path="/admin/education" element={<EducationManager />} />
              <Route path="/admin/achievements" element={<AchievementManager />} />
              <Route path="/admin/profile" element={<ProfileManager />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PortfolioProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
