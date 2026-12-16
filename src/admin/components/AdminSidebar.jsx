import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Award,
  FileText,
  Cpu,
  FolderGit2,
  GraduationCap,
  Trophy,
  User,
  Settings,
  ExternalLink,
  X
} from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const adminNavItems = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Projects', to: '/admin/projects', icon: FolderGit2 },
  { label: 'Skills', to: '/admin/skills', icon: Cpu },
  { label: 'Certificates', to: '/admin/certificates', icon: Award },
  { label: 'Documents & Resume', to: '/admin/documents', icon: FileText },
  { label: 'Education', to: '/admin/education', icon: GraduationCap },
  { label: 'Achievements & Training', to: '/admin/achievements', icon: Trophy },
  { label: 'Profile', to: '/admin/profile', icon: User },
  { label: 'Social & Settings', to: '/admin/settings', icon: Settings }
];

export default function AdminSidebar({ isOpen, onClose }) {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {isOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="admin-sidebar-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="logo-badge" style={{ width: '36px', height: '36px' }}>
              <span className="font-mono" style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--accent-primary)' }}>
                DC
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem', color: '#fff' }}>Admin CMS</div>
              <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-primary)' }}>
                PRIVATE_CONTROL
              </div>
            </div>
          </div>

          <button
            type="button"
            className="admin-mobile-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`admin-nav-link ${isActive ? 'active' : ''}`}
              >
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="adminActiveNav"
                    className="admin-nav-active-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={17} style={{ position: 'relative', zIndex: 1 }} />
                <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber-outline"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>View Public Site</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </aside>
    </>
  );
}
