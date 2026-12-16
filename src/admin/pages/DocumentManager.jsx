import React, { useEffect, useState } from 'react';
import { Plus, Eye, Trash2, CheckCircle2, Globe, EyeOff, FileText } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DataTable from '../components/DataTable';
import UploadComponent from '../components/UploadComponent';
import ConfirmDialog from '../components/ConfirmDialog';
import CertificatePreviewModal from '../../components/CertificatePreviewModal';
import {
  getAllDocumentsAdmin,
  saveDocument,
  setActiveResume,
  deleteDocument,
  resolveDocumentPreviewUrl
} from '../../services/documentService';
import { usePortfolio } from '../../context/PortfolioContext';

const CATEGORIES = ['Resume', 'Certificates', 'Academic Documents', 'Project Documents', 'Other'];

const emptyForm = {
  title: '',
  description: '',
  category: 'Resume',
  file_name: 'Dhairya_Chandra_Resume.pdf',
  file_path: '',
  storage_path: '',
  mime_type: '',
  file_size: 0,
  version: 1,
  is_active_resume: false,
  is_published: false
};

export default function DocumentManager() {
  const { refreshPortfolio } = usePortfolio();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getAllDocumentsAdmin();
      setRows(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resumeVersions = rows.filter((d) => d.category === 'Resume');

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Document title is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const nextVersion =
        form.category === 'Resume' ? resumeVersions.length + 1 : form.version;
      await saveDocument({
        ...form,
        version: nextVersion,
        file_name: form.category === 'Resume' ? 'Dhairya_Chandra_Resume.pdf' : form.file_name
      });
      setShowForm(false);
      setForm(emptyForm);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePublishResume = async (doc) => {
    try {
      await setActiveResume(doc);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleTogglePublish = async (doc) => {
    try {
      await saveDocument({ is_published: !doc.is_published }, doc.id);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePreview = async (doc) => {
    const url = await resolveDocumentPreviewUrl(doc);
    if (!url) {
      setError('No uploaded document URL available to preview.');
      return;
    }
    setPreviewDoc({
      id: doc.id,
      title: doc.title,
      organization: doc.category,
      filePath: url,
      isAvailable: true
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteDocument(deleteTarget);
      setDeleteTarget(null);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout title="Document & Resume Manager">
      <div className="admin-page-toolbar">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Manage Resume versions, Academic Documents, Certificates, and private files. Private documents stay hidden unless explicitly published.
        </p>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '9px 16px', fontSize: '0.84rem' }}
          onClick={() => {
            setForm(emptyForm);
            setShowForm((s) => !s);
          }}
        >
          <Plus size={16} />
          <span>{showForm ? 'Close Upload' : 'Upload Document / Resume'}</span>
        </button>
      </div>

      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="admin-panel-card" style={{ marginBottom: '24px' }}>
          <h2 className="admin-panel-heading">Upload Document</h2>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Document Title *</label>
              <input
                className="form-input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Dhairya Chandra Resume v2"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: '80px' }}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <UploadComponent
              bucket="documents"
              folder={form.category.toLowerCase().replace(/\s+/g, '-')}
              label="Upload PDF or Image"
              onUploaded={(res) =>
                setForm((prev) => ({
                  ...prev,
                  storage_path: res.storagePath,
                  file_path: res.url || prev.file_path,
                  file_name: prev.category === 'Resume' ? 'Dhairya_Chandra_Resume.pdf' : res.fileName,
                  mime_type: res.mimeType,
                  file_size: res.fileSize
                }))
              }
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '10px' }}>
            <label className="admin-checkbox-row">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />
              <span>Publish publicly</span>
            </label>

            {form.category === 'Resume' && (
              <label className="admin-checkbox-row">
                <input
                  type="checkbox"
                  checked={form.is_active_resume}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      is_active_resume: e.target.checked,
                      is_published: e.target.checked ? true : form.is_published
                    })
                  }
                />
                <span>Set as Active Public Resume (Dhairya_Chandra_Resume.pdf)</span>
              </label>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 20px' }}>
              {saving ? 'Saving...' : 'Save Document'}
            </button>
            <button type="button" className="btn-secondary" style={{ padding: '10px 18px' }} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Resume Version History Card */}
      <div className="admin-panel-card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <FileText size={18} color="#00f2fe" />
          <h2 className="admin-panel-heading" style={{ marginBottom: 0 }}>Resume Version History</h2>
        </div>
        {resumeVersions.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
            No resume versions uploaded in database yet. Upload a Resume PDF above to manage versions.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {resumeVersions.map((doc) => (
              <div key={doc.id} className="admin-activity-item">
                <div>
                  <strong style={{ color: '#fff' }}>{doc.title}</strong>
                  <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                    v{doc.version || 1}
                  </span>
                  {doc.is_active_resume && (
                    <span className="font-mono admin-badge published" style={{ marginLeft: '10px' }}>
                      ACTIVE RESUME
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="button" className="admin-icon-btn" onClick={() => handlePreview(doc)} title="Preview">
                    <Eye size={15} />
                  </button>
                  {!doc.is_active_resume && (
                    <button
                      type="button"
                      className="btn-cyber-outline"
                      style={{ padding: '5px 10px', fontSize: '0.74rem' }}
                      onClick={() => handlePublishResume(doc)}
                    >
                      <CheckCircle2 size={13} />
                      <span>Set Active</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All Documents Table */}
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading documents...</p>
      ) : (
        <DataTable
          columns={[
            { key: 'title', label: 'Title' },
            { key: 'category', label: 'Category' },
            { key: 'file_name', label: 'Filename' },
            {
              key: 'is_published',
              label: 'Visibility',
              render: (r) => (
                <span className={`font-mono admin-badge ${r.is_published ? 'published' : 'draft'}`}>
                  {r.is_published ? 'Public' : 'Private'}
                </span>
              )
            }
          ]}
          rows={rows}
          renderActions={(doc) => (
            <>
              <button type="button" className="admin-icon-btn" title="Private Preview" onClick={() => handlePreview(doc)}>
                <Eye size={15} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                title={doc.is_published ? 'Make Private' : 'Publish'}
                onClick={() => handleTogglePublish(doc)}
              >
                {doc.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" title="Delete" onClick={() => setDeleteTarget(doc)}>
                <Trash2 size={15} />
              </button>
            </>
          )}
        />
      )}

      <CertificatePreviewModal
        certificate={previewDoc}
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Document"
        message={`Delete "${deleteTarget?.title}" permanently?`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
