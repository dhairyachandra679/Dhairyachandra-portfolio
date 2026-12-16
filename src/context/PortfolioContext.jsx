import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { defaultPortfolioConfig } from '../data/portfolioConfig';
import { fetchPublishedPortfolio } from '../services/portfolioService';
import { isSupabaseConfigured } from '../services/supabase';

const PortfolioContext = createContext(null);
const CACHE_KEY = 'dc_portfolio_cache_v1';

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        return { ...defaultPortfolioConfig, ...JSON.parse(cached) };
      }
    } catch {
      // Ignore cache read error
    }
    return defaultPortfolioConfig;
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const refreshPortfolio = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setIsSyncing(true);
    try {
      const remote = await fetchPublishedPortfolio();
      if (!remote) return;

      const merged = {
        profile: remote.profile || defaultPortfolioConfig.profile,
        projects: remote.projects && remote.projects.length > 0 ? remote.projects : defaultPortfolioConfig.projects,
        skills: remote.skills && remote.skills.length > 0 ? remote.skills : defaultPortfolioConfig.skills,
        certificates: remote.certificates && remote.certificates.length > 0
          ? remote.certificates.map((c) => ({
              ...c,
              isAvailable: Boolean(c.storage_path || (c.file_path && c.status !== 'Coming Soon'))
            }))
          : defaultPortfolioConfig.certificates,
        education: remote.education && remote.education.length > 0 ? remote.education : defaultPortfolioConfig.education,
        achievements: remote.achievements && remote.achievements.length > 0 ? remote.achievements : defaultPortfolioConfig.achievements,
        training: remote.training && remote.training.length > 0 ? remote.training : defaultPortfolioConfig.training,
        socialLinks: remote.socialLinks || defaultPortfolioConfig.socialLinks
      };

      setPortfolio(merged);
      setLastSyncedAt(new Date().toISOString());
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore quota error
      }
    } catch {
      // Keep current/fallback data if offline
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();

    // Revalidate when tab regains focus
    const handleFocus = () => {
      refreshPortfolio();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        isSyncing,
        lastSyncedAt,
        refreshPortfolio,
        isSupabaseConfigured
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
