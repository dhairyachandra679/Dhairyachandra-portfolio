import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute
 * Blocks unauthenticated or non-admin users from accessing any /admin/* route.
 * Authorization is verified against Supabase `admin_users` (enforced by RLS).
 */
export default function ProtectedRoute() {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-spinner" />
        <p className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)' }}>
          VERIFYING ADMIN SESSION...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
