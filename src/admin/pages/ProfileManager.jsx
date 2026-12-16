import React, { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import UploadComponent from '../components/UploadComponent';
import { getProfileAdmin, saveProfile } from '../../services/portfolioService';
import { usePortfolio } from '../../context/PortfolioContext';
import { defaultPortfolioConfig } from '../../data/portfolioConfig';

export default function ProfileManager() {
  const { refreshPortfolio } = usePortfolio();
  const [profileId, setProfileId] = useState(null);
  const [form, setForm] = useState({
    ...defaultPortfolioConfig.profile,
    aboutText: (defaultPortfolioConfig.profile.about_paragraphs || []).join('\n\n')
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getProfileAdmin()
      .then((data) => {
        if (data) {
          setProfileId(data.id);
          setForm({
            ...data,
            aboutText: Array.isArray(data.about_paragraphs) ? data.about_paragraphs.join('\n\n') : ''
          });
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSavedMsg('');
    try {
      const payload = {
        full_name: form.full_name,
        designation: form.designation,
        short_title: form.short_title,
        headline: form.headline,
        subheadline: form.subheadline,
        about_paragraphs: form.aboutText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
        monogram: form.monogram,
        profile_image_url: form.profile_image_url || null,
        location: form.location,
        email: form.email,
        phone: form.phone,
        availability_status: form.availability_status,
        education_summary: form.education_summary,
        cgpa: form.cgpa,
        graduation_year: form.graduation_year,
        academic_year: form.academic_year,
        is_published: true
      };
      const saved = await saveProfile(payload, profileId);
      setProfileId(saved.id);
      setSavedMsg('Profile updated and synced with the public portfolio.');
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Personal Profile Manager">
      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}
      {savedMsg && (
        <div className="admin-alert success" style={{ marginBottom: '16px' }}>
          <CheckCircle2 size={16} />
          <span>{savedMsg}</span>
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading profile...</p>
      ) : (
        <form onSubmit={handleSave} className="admin-panel-card">
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.full_name || ''} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Professional Designation</label>
              <input className="form-input" value={form.designation || ''} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Short Title</label>
              <input className="form-input" value={form.short_title || ''} onChange={(e) => setForm({ ...form, short_title: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Profile Monogram</label>
              <input className="form-input" maxLength={4} value={form.monogram || ''} onChange={(e) => setForm({ ...form, monogram: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Availability Status</label>
              <input className="form-input" value={form.availability_status || ''} onChange={(e) => setForm({ ...form, availability_status: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Education Summary</label>
              <input className="form-input" value={form.education_summary || ''} onChange={(e) => setForm({ ...form, education_summary: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Academic Year / CGPA / Grad Year</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.7fr 0.8fr', gap: '8px' }}>
                <input className="form-input" value={form.academic_year || ''} onChange={(e) => setForm({ ...form, academic_year: e.target.value })} placeholder="Third Year" />
                <input className="form-input" value={form.cgpa || ''} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} placeholder="7.50" />
                <input className="form-input" value={form.graduation_year || ''} onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} placeholder="2027" />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Hero Subheadline</label>
            <textarea className="form-textarea" style={{ minHeight: '75px' }} value={form.subheadline || ''} onChange={(e) => setForm({ ...form, subheadline: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">About Section (separate paragraphs with a blank line)</label>
            <textarea className="form-textarea" style={{ minHeight: '130px' }} value={form.aboutText} onChange={(e) => setForm({ ...form, aboutText: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Profile Image (Optional — leave empty to show animated DC monogram)</label>
            <UploadComponent
              bucket="profile-images"
              folder="avatar"
              accept="image/png,image/jpeg,image/webp"
              hint="PNG, JPG, WEBP"
              label="Upload Profile Image"
              onUploaded={(res) => setForm((prev) => ({ ...prev, profile_image_url: res.url || '' }))}
            />
          </div>

          <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '11px 22px' }}>
            <Save size={16} />
            <span>{saving ? 'Saving Profile...' : 'Save & Publish Profile'}</span>
          </button>
        </form>
      )}
    </AdminLayout>
  );
}
