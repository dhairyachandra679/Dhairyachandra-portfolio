import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import {
  getCurrentAdminSession,
  signInAdmin,
  signOutAdmin,
  verifyAdminAuthorization
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCurrentAdminSession();
      setSession(res.session);
      setIsAdmin(res.isAdmin);
      setAdminProfile(res.adminProfile);
    } catch {
      setSession(null);
      setIsAdmin(false);
      setAdminProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();

    if (!isSupabaseConfigured || !supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        if (!newSession?.user) {
          setSession(null);
          setIsAdmin(false);
          setAdminProfile(null);
          setLoading(false);
          return;
        }
        const authCheck = await verifyAdminAuthorization(newSession.user.id);
        setSession(authCheck.isAdmin ? newSession : null);
        setIsAdmin(authCheck.isAdmin);
        setAdminProfile(authCheck.adminProfile);
        setLoading(false);
      }
    );

    return () => subscription?.unsubscribe();
  }, [checkSession]);

  const login = async (email, password) => {
    const res = await signInAdmin(email, password);
    setSession(res.session);
    setIsAdmin(true);
    setAdminProfile(res.adminProfile);
    return res;
  };

  const logout = async () => {
    await signOutAdmin();
    setSession(null);
    setIsAdmin(false);
    setAdminProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        adminProfile,
        isAdmin,
        loading,
        isSupabaseConfigured,
        login,
        logout,
        refreshAuth: checkSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
