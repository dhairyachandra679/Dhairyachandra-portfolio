import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldAlert, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { sendPasswordReset } from '../../services/authService';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { isAdmin, loading, login, isSupabaseConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    if (!loading && isAdmin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAdmin, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    if (!email.trim()) {
      setError('Please enter your administrator email.');
      return;
    }

    if (forgotMode) {
      setSubmitting(true);
      try {
        await sendPasswordReset(email);
        setInfoMsg('Password reset instructions have been sent to your email.');
      } catch (err) {
        setError(err.message || 'Unable to send reset email.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <motion.div
        className="admin-login-card"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="logo-badge" style={{ width: '42px', height: '42px' }}>
              <span className="font-mono" style={{ fontWeight: 800, color: '#00f2fe' }}>DC</span>
            </div>
            <div>
              <h1 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff' }}>Admin Access</h1>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                AUTHORIZED ADMINISTRATOR ONLY
              </div>
            </div>
          </div>

          <Link to="/" className="btn-secondary" style={{ padding: '7px 12px', fontSize: '0.78rem' }}>
            <ArrowLeft size={14} />
            <span>Portfolio</span>
          </Link>
        </div>

        {!isSupabaseConfigured && (
          <div className="admin-alert warning" style={{ marginBottom: '18px' }}>
            <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Supabase not configured yet.</strong>
              <p style={{ fontSize: '0.78rem', marginTop: '2px' }}>
                Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env</code> and run the SQL migration to sign in.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="admin-email" className="form-label">Administrator Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="form-input"
                style={{ paddingLeft: '42px' }}
              />
            </div>
          </div>

          {!forgotMode && (
            <div className="form-group">
              <label htmlFor="admin-password" className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="form-input"
                  style={{ paddingLeft: '42px', paddingRight: '44px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer'
                  }}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="admin-alert error" style={{ marginBottom: '16px' }}>
              <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{error}</span>
            </div>
          )}

          {infoMsg && (
            <div className="admin-alert success" style={{ marginBottom: '16px' }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{infoMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary"
            style={{ width: '100%', padding: '13px' }}
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="spin-icon" />
                <span>{forgotMode ? 'Sending Reset Link...' : 'Authenticating...'}</span>
              </>
            ) : (
              <span>{forgotMode ? 'Send Password Reset Email' : 'Sign In to Dashboard'}</span>
            )}
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '18px', fontSize: '0.8rem' }}>
          <button
            type="button"
            onClick={() => {
              setForgotMode((m) => !m);
              setError('');
              setInfoMsg('');
            }}
            style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer' }}
          >
            {forgotMode ? 'Back to Sign In' : 'Forgot Password?'}
          </button>

          <span className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
            RLS PROTECTED
          </span>
        </div>
      </motion.div>
    </div>
  );
}
