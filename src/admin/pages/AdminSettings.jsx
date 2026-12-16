import React, { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import { getSocialLinksAdmin, saveSocialLinks } from '../../services/portfolioService';
import { usePortfolio } from '../../context/PortfolioContext';
import { defaultPortfolioConfig } from '../../data/portfolioConfig';

export default function AdminSettings() {
  const { refreshPortfolio } = usePortfolio();
  const [settingsId, setSettingsId] = useState(null);
  const [form, setForm] = useState(defaultPortfolioConfig.socialLinks);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getSocialLinksAdmin()
      .then((data) => {
        if (data) {
          setSettingsId(data.id);
          setForm(data);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const isValidUrl = (val) => {
    if (!val) return false;
    try {
      const u = new URL(val);
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSavedMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email || '')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidUrl(form.linkedin_url)) {
      setError('Please enter a valid LinkedIn URL starting with https://');
      return;
    }
    if (!isValidUrl(form.github_url)) {
      setError('Please enter a valid GitHub URL starting with https://');
      return;
    }

    setSaving(true);
    try {
      const saved = await saveSocialLinks(
        {
          email: form.email.trim(),
          linkedin_url: form.linkedin_url.trim(),
          github_url: form.github_url.trim(),
          phone: (form.phone || '').trim(),
          location: (form.location || '').trim(),
          contact_description: (form.contact_description || '').trim(),
          resume_url: (form.resume_url || '/resume.pdf').trim(),
          is_published: true
        },
        settingsId
      );
      setSettingsId(saved.id);
      setSavedMsg('Social links and contact settings saved & synced.');
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Social Links & Contact Settings">
      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}
      {savedMsg && (
        <div className="admin-alert success" style={{ marginBottom: '16px' }}>
          <CheckCircle2 size={16} />
          <span>{savedMsg}</span>
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading settings...</p>
      ) : (
        <form onSubmit={handleSave} className="admin-panel-card">
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input type="email" className="form-input" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn URL *</label>
              <input type="url" className="form-input" value={form.linkedin_url || ''} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub URL *</label>
              <input type="url" className="form-input" value={form.github_url || ''} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Resume Download Path / URL</label>
              <input className="form-input" value={form.resume_url || ''} onChange={(e) => setForm({ ...form, resume_url: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Contact Section Description</label>
            <textarea className="form-textarea" style={{ minHeight: '90px' }} value={form.contact_description || ''} onChange={(e) => setForm({ ...form, contact_description: e.target.value })} />
          </div>

          <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '11px 22px' }}>
            <Save size={16} />
            <span>{saving ? 'Saving Settings...' : 'Save Contact Settings'}</span>
          </button>
        </form>
      )}
    </AdminLayout>
  );
}
