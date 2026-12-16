import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Globe, EyeOff } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DataTable from '../components/DataTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { getEducationAdmin, saveEducation, deleteEducation } from '../../services/portfolioService';
import { usePortfolio } from '../../context/PortfolioContext';

const emptyEdu = {
  level: 'Diploma',
  degree: '',
  institution: '',
  branch: '',
  academic_year: '',
  metric_label: 'CGPA',
  metric_value: '',
  graduation_year: '',
  description: '',
  display_order: 1,
  is_published: true
};

export default function EducationManager() {
  const { refreshPortfolio } = usePortfolio();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyEdu);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      setRows(await getEducationAdmin());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      level: item.level || 'Diploma',
      degree: item.degree || '',
      institution: item.institution || '',
      branch: item.branch || '',
      academic_year: item.academic_year || '',
      metric_label: item.metric_label || 'CGPA',
      metric_value: item.metric_value || '',
      graduation_year: item.graduation_year || '',
      description: item.description || '',
      display_order: item.display_order || 1,
      is_published: Boolean(item.is_published)
    });
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.degree.trim() || !form.institution.trim()) {
      setError('Course / Degree and College / School name are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await saveEducation(form, editingId);
      setShowForm(false);
      setEditingId(null);
      setForm(emptyEdu);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item) => {
    await saveEducation({ is_published: !item.is_published }, item.id);
    await loadData();
    await refreshPortfolio();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    await deleteEducation(deleteTarget.id, deleteTarget.degree);
    setDeleteTarget(null);
    await loadData();
    await refreshPortfolio();
  };

  return (
    <AdminLayout title="Education Management">
      <div className="admin-page-toolbar">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Manage diploma, college, CGPA, graduation year, and school education records.
        </p>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '9px 16px', fontSize: '0.84rem' }}
          onClick={() => {
            setEditingId(null);
            setForm(emptyEdu);
            setShowForm((s) => !s);
          }}
        >
          <Plus size={16} />
          <span>{showForm ? 'Close Form' : 'Add Education'}</span>
        </button>
      </div>

      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="admin-panel-card" style={{ marginBottom: '24px' }}>
          <h2 className="admin-panel-heading">{editingId ? 'Edit Education' : 'Add Education'}</h2>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Level (e.g. Diploma, SSC)</label>
              <input className="form-input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Course / Degree *</label>
              <input className="form-input" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">College / School Name *</label>
              <input className="form-input" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Branch</label>
              <input className="form-input" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Academic Year / Status</label>
              <input className="form-input" value={form.academic_year} onChange={(e) => setForm({ ...form, academic_year: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Metric Label (CGPA / Percentage)</label>
              <input className="form-input" value={form.metric_label} onChange={(e) => setForm({ ...form, metric_label: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">CGPA / Percentage Value</label>
              <input className="form-input" value={form.metric_value} onChange={(e) => setForm({ ...form, metric_value: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input className="form-input" value={form.graduation_year} onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Academic Description</label>
            <textarea className="form-textarea" style={{ minHeight: '80px' }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <label className="admin-checkbox-row">
            <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} />
            <span>Publish on public portfolio</span>
          </label>

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 20px' }}>
              {saving ? 'Saving...' : 'Save Education'}
            </button>
            <button type="button" className="btn-secondary" style={{ padding: '10px 18px' }} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading education records...</p>
      ) : (
        <DataTable
          columns={[
            { key: 'level', label: 'Level' },
            { key: 'degree', label: 'Course' },
            { key: 'institution', label: 'Institution' },
            { key: 'metric_value', label: 'Score' },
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
          renderActions={(item) => (
            <>
              <button type="button" className="admin-icon-btn" title="Edit" onClick={() => handleEdit(item)}><Edit3 size={15} /></button>
              <button type="button" className="admin-icon-btn" title="Toggle Visibility" onClick={() => handleTogglePublish(item)}>
                {item.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" title="Delete" onClick={() => setDeleteTarget(item)}><Trash2 size={15} /></button>
            </>
          )}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Education Record"
        message={`Delete "${deleteTarget?.degree}"?`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
