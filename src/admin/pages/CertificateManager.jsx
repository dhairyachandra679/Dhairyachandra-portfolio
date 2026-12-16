import React, { useEffect, useState } from 'react';
import { Plus, Eye, Trash2, Edit3, Globe, EyeOff, Info } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DataTable from '../components/DataTable';
import UploadComponent from '../components/UploadComponent';
import ConfirmDialog from '../components/ConfirmDialog';
import CertificatePreviewModal from '../../components/CertificatePreviewModal';
import {
  getAllCertificatesAdmin,
  saveCertificate,
  deleteCertificate,
  resolveCertificatePreviewUrl
} from '../../services/certificateService';
import { usePortfolio } from '../../context/PortfolioContext';

const emptyForm = {
  title: '',
  organization: '',
  issue_date: '',
  description: '',
  type: 'certification',
  status: 'Published',
  file_path: '',
  storage_path: '',
  mime_type: '',
  display_order: 1,
  is_published: false
};

export default function CertificateManager() {
  const { refreshPortfolio } = usePortfolio();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [previewCert, setPreviewCert] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getAllCertificatesAdmin();
      const getRank = (c) => {
        const title = (c.title || '').toLowerCase();
        const org = (c.organization || '').toLowerCase();
        if (title.includes('udemy') || org.includes('udemy')) return 1000;
        if (org.includes('scaler') || title.includes('voice grand finale')) return 950;
        if (title.includes('semiconductor')) return 900;
        return Number(c.display_order ?? 99);
      };
      const sorted = [...data].sort((a, b) => getRank(a) - getRank(b));
      setRows(sorted);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (cert) => {
    setEditingId(cert.id);
    setForm({
      title: cert.title || '',
      organization: cert.organization || '',
      issue_date: cert.issue_date || '',
      description: cert.description || '',
      type: cert.type || 'certification',
      status: cert.status || 'Published',
      file_path: cert.file_path || '',
      storage_path: cert.storage_path || '',
      mime_type: cert.mime_type || '',
      display_order: cert.display_order || 1,
      is_published: Boolean(cert.is_published)
    });
    setShowForm(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.organization.trim()) {
      setError('Title and Issuing Organization are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await saveCertificate(form, editingId);
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (cert) => {
    try {
      await saveCertificate({ is_published: !cert.is_published }, cert.id);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePreview = async (cert) => {
    const url = await resolveCertificatePreviewUrl(cert);
    if (!url) {
      setError('No uploaded PDF or file path found for this certificate.');
      return;
    }
    setPreviewCert({ ...cert, filePath: url, isAvailable: true });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCertificate(deleteTarget);
      setDeleteTarget(null);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout title="Certificate Management">
      <div className="admin-page-toolbar">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Upload PDFs/images, edit details, preview privately, and control public visibility.
        </p>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '9px 16px', fontSize: '0.84rem' }}
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm);
            setShowForm((s) => !s);
          }}
        >
          <Plus size={16} />
          <span>{showForm ? 'Close Form' : 'Add Certificate'}</span>
        </button>
      </div>

      {/* Security Transparency Notice */}
      <div className="admin-alert info" style={{ marginBottom: '20px' }}>
        <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span style={{ fontSize: '0.82rem' }}>
          Public certificate previews use view-only modals and short-lived signed URLs when stored in private Supabase buckets. Note: browser-based preview controls hide download/print buttons but cannot completely prevent OS-level screenshots or extraction.
        </span>
      </div>

      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="admin-panel-card" style={{ marginBottom: '24px' }}>
          <h2 className="admin-panel-heading">{editingId ? 'Edit Certificate' : 'Add New Certificate'}</h2>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Certificate Title *</label>
              <input
                className="form-input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Udemy – Product AI Design"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Issuing Organization *</label>
              <input
                className="form-input"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="e.g. Udemy / Microsoft / Gardi Vidyapith"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Issue Date</label>
              <input
                className="form-input"
                value={form.issue_date}
                onChange={(e) => setForm({ ...form, issue_date: e.target.value })}
                placeholder="e.g. June 2026"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Type</label>
              <select
                className="form-input"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="certification">Certification</option>
                <option value="achievement">Achievement</option>
                <option value="training">Training</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status Label</label>
              <select
                className="form-input"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Published">Published (Available)</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number"
                className="form-input"
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: '90px' }}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Upload / Replace Certificate PDF or Image</label>
            <UploadComponent
              bucket="certificates"
              folder="certs"
              label={form.storage_path ? 'Replace Uploaded Certificate' : 'Upload Certificate File'}
              onUploaded={(res) =>
                setForm((prev) => ({
                  ...prev,
                  storage_path: res.storagePath,
                  file_path: res.url || prev.file_path,
                  mime_type: res.mimeType,
                  status: 'Published'
                }))
              }
            />
          </div>

          <label className="admin-checkbox-row">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            />
            <span>Publish on public portfolio</span>
          </label>

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 20px' }}>
              {saving ? 'Saving...' : 'Save Certificate'}
            </button>
            <button type="button" className="btn-secondary" style={{ padding: '10px 18px' }} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading certificates...</p>
      ) : (
        <DataTable
          columns={[
            { key: 'title', label: 'Title' },
            { key: 'organization', label: 'Organization' },
            { key: 'status', label: 'Status' },
            {
              key: 'is_published',
              label: 'Visibility',
              render: (r) => (
                <span className={`font-mono admin-badge ${r.is_published ? 'published' : 'draft'}`}>
                  {r.is_published ? 'Published' : 'Draft'}
                </span>
              )
            }
          ]}
          rows={rows}
          renderActions={(cert) => (
            <>
              <button type="button" className="admin-icon-btn" title="Preview" onClick={() => handlePreview(cert)}>
                <Eye size={15} />
              </button>
              <button type="button" className="admin-icon-btn" title="Edit" onClick={() => handleEdit(cert)}>
                <Edit3 size={15} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                title={cert.is_published ? 'Unpublish' : 'Publish'}
                onClick={() => handleTogglePublish(cert)}
              >
                {cert.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" title="Delete" onClick={() => setDeleteTarget(cert)}>
                <Trash2 size={15} />
              </button>
            </>
          )}
        />
      )}

      <CertificatePreviewModal
        certificate={previewCert}
        isOpen={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Certificate"
        message={`Delete "${deleteTarget?.title}"? This removes the record and any uploaded file.`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
