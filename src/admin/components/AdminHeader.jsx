import React from 'react';
import { Menu, LogOut, RefreshCw, Globe } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePortfolio } from '../../context/PortfolioContext';

export default function AdminHeader({ title, onToggleSidebar }) {
  const { adminProfile, logout } = useAuth();
  const { refreshPortfolio, isSyncing } = usePortfolio();

  return (
    <header className="admin-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          className="admin-hamburger-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
            {title || 'Admin Panel'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: '#6ee7b7' }} className="font-mono">
            <Globe size={11} />
            <span>LIVE PORTFOLIO SYNCED</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={refreshPortfolio}
          className="btn-secondary"
          style={{ padding: '7px 12px', fontSize: '0.78rem' }}
          title="Revalidate public website cache"
        >
          <RefreshCw size={14} className={isSyncing ? 'spin-icon' : ''} />
          <span className="admin-hide-xs">Sync</span>
        </button>

        {adminProfile && (
          <div className="glass-pill admin-hide-sm" style={{ padding: '5px 12px', fontSize: '0.75rem' }}>
            <span>{adminProfile.email}</span>
          </div>
        )}

        <button
          type="button"
          onClick={logout}
          className="btn-cyber-outline"
          style={{ padding: '7px 12px', fontSize: '0.78rem', borderColor: 'rgba(239, 68, 68, 0.4)', color: '#fca5a5' }}
        >
          <LogOut size={14} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
