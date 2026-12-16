import React, { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Globe,
  EyeOff,
  GripVertical,
  Star,
  ArrowUp,
  ArrowDown,
  Save,
  X
} from 'lucide-react';
import { Reorder } from 'framer-motion';
import AdminLayout from '../layouts/AdminLayout';
import UploadComponent from '../components/UploadComponent';
import ConfirmDialog from '../components/ConfirmDialog';
import {
  getAllProjectsAdmin,
  saveProject,
  reorderProjects,
  deleteProject
} from '../../services/projectService';
import { usePortfolio } from '../../context/PortfolioContext';

const emptyProject = {
  name: '',
  subtitle: '',
  category: 'Web Project',
  category_slug: 'web',
  status: 'In Development',
  badge_color: 'cyan',
  short_description: '',
  full_description: '',
  featuresText: '',
  technologiesText: '',
  image_url: '',
  screenshots: [],
  github_url: '',
  demo_url: '',
  display_order: 1,
  is_featured: false,
  is_published: true
};

export default function ProjectManager() {
  const { refreshPortfolio } = usePortfolio();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderDirty, setOrderDirty] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getAllProjectsAdmin();
      setRows(data);
      setOrderDirty(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || '',
      subtitle: p.subtitle || '',
      category: p.category || '',
      category_slug: p.category_slug || 'concept',
      status: p.status || 'In Development',
      badge_color: p.badge_color || 'cyan',
      short_description: p.short_description || '',
      full_description: p.full_description || '',
      featuresText: Array.isArray(p.features) ? p.features.join('\n') : '',
      technologiesText: Array.isArray(p.technologies) ? p.technologies.join(', ') : '',
      image_url: p.image_url || '',
      screenshots: Array.isArray(p.screenshots) ? p.screenshots : [],
      github_url: p.github_url || '',
      demo_url: p.demo_url || '',
      display_order: p.display_order || 1,
      is_featured: Boolean(p.is_featured),
      is_published: Boolean(p.is_published)
    });
    setShowForm(true);
    setError('');
    setStatusMsg('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.short_description.trim()) {
      setError('Project name and short description are required.');
      return;
    }
    setSaving(true);
    setError('');
    setStatusMsg('');

    const payload = {
      name: form.name.trim(),
      subtitle: form.subtitle.trim(),
      category: form.category.trim(),
      category_slug: form.category_slug,
      status: form.status.trim(),
      badge_color: form.badge_color,
      short_description: form.short_description.trim(),
      full_description: (form.full_description || form.short_description).trim(),
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: form.technologiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      image_url: form.image_url.trim() || null,
      screenshots: Array.isArray(form.screenshots) ? form.screenshots : [],
      github_url: form.github_url.trim() || null,
      demo_url: form.demo_url.trim() || null,
      display_order: Number(form.display_order) || rows.length + 1,
      is_featured: Boolean(form.is_featured),
      is_published: Boolean(form.is_published)
    };

    try {
      await saveProject(payload, editingId);
      setShowForm(false);
      setEditingId(null);
      setForm(emptyProject);
      setStatusMsg('Project saved and synced with public portfolio.');
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (p) => {
    try {
      await saveProject({ name: p.name, slug: p.slug, is_published: !p.is_published }, p.id);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleFeatured = async (p) => {
    try {
      await saveProject({ name: p.name, slug: p.slug, is_featured: !p.is_featured }, p.id);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDragReorder = (newOrder) => {
    setRows(newOrder);
    setOrderDirty(true);
    setStatusMsg('');
  };

  const moveItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const copy = [...rows];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setRows(copy);
    setOrderDirty(true);
  };

  const handleSaveOrder = async () => {
    setSavingOrder(true);
    setError('');
    try {
      await reorderProjects(rows);
      setOrderDirty(false);
      setStatusMsg('Project order saved to Supabase & synced publicly.');
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingOrder(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProject(deleteTarget.id, deleteTarget.name);
      setDeleteTarget(null);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout title="Project Management">
      <div className="admin-page-toolbar">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Drag and drop (or use arrows) to reorder projects on desktop or phone, mark Featured, upload screenshots, and publish live.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {orderDirty && (
            <button
              type="button"
              disabled={savingOrder}
              onClick={handleSaveOrder}
              className="btn-cyber-outline"
              style={{ padding: '9px 16px', fontSize: '0.84rem', borderColor: '#10b981', color: '#6ee7b7' }}
            >
              <Save size={15} />
              <span>{savingOrder ? 'Saving Order...' : 'Save Order'}</span>
            </button>
          )}

          <button
            type="button"
            className="btn-primary"
            style={{ padding: '9px 16px', fontSize: '0.84rem' }}
            onClick={() => {
              setEditingId(null);
              setForm({ ...emptyProject, display_order: rows.length + 1 });
              setShowForm((s) => !s);
            }}
          >
            <Plus size={16} />
            <span>{showForm ? 'Close Form' : 'Add Project'}</span>
          </button>
        </div>
      </div>

      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}
      {statusMsg && <div className="admin-alert success" style={{ marginBottom: '16px' }}>{statusMsg}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="admin-panel-card" style={{ marginBottom: '24px' }}>
          <h2 className="admin-panel-heading">{editingId ? 'Edit Project' : 'Add Project'}</h2>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Project Name *</label>
              <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Subtitle</label>
              <input className="form-input" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Category Label</label>
              <input className="form-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Filter Tab</label>
              <select className="form-input" value={form.category_slug} onChange={(e) => setForm({ ...form, category_slug: e.target.value })}>
                <option value="marketplace">Featured &amp; Marketplace</option>
                <option value="ai">AI &amp; Marketing</option>
                <option value="concept">Audio &amp; Visual Concepts</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="In Development">In Development</option>
                <option value="Project Concept">Project Concept</option>
                <option value="Application Concept">Application Concept</option>
                <option value="National-Level 2nd Rank">National-Level 2nd Rank</option>
                <option value="Prototype">Prototype</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input type="number" className="form-input" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub URL (Optional)</label>
              <input type="url" className="form-input" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} placeholder="https://github.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label">Live Demo URL (Optional)</label>
              <input type="url" className="form-input" value={form.demo_url} onChange={(e) => setForm({ ...form, demo_url: e.target.value })} placeholder="https://..." />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Short Description *</label>
            <textarea className="form-textarea" style={{ minHeight: '75px' }} value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Full Description</label>
            <textarea className="form-textarea" style={{ minHeight: '95px' }} value={form.full_description} onChange={(e) => setForm({ ...form, full_description: e.target.value })} />
          </div>

          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Features (one per line)</label>
              <textarea className="form-textarea" style={{ minHeight: '90px' }} value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Technologies / Tags (comma-separated)</label>
              <textarea className="form-textarea" style={{ minHeight: '90px' }} value={form.technologiesText} onChange={(e) => setForm({ ...form, technologiesText: e.target.value })} />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Cover Image (Optional)</label>
              <UploadComponent
                bucket="project-images"
                folder="projects"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                hint="PNG, JPG, WEBP, SVG"
                label="Upload Cover Image"
                onUploaded={(res) => setForm((prev) => ({ ...prev, image_url: res.url || '' }))}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Additional Screenshot (Optional)</label>
              <UploadComponent
                bucket="project-images"
                folder="screenshots"
                accept="image/png,image/jpeg,image/webp"
                hint="PNG, JPG, WEBP"
                label="Add Project Screenshot"
                onUploaded={(res) =>
                  res.url &&
                  setForm((prev) => ({
                    ...prev,
                    screenshots: [...(prev.screenshots || []), res.url]
                  }))
                }
              />
              {form.screenshots.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  {form.screenshots.map((sUrl, idx) => (
                    <span key={idx} className="glass-pill font-mono" style={{ fontSize: '0.72rem' }}>
                      <span>Screenshot {idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            screenshots: prev.screenshots.filter((_, i) => i !== idx)
                          }))
                        }
                        style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer' }}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '6px' }}>
            <label className="admin-checkbox-row">
              <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} />
              <span>Publish on public portfolio</span>
            </label>

            <label className="admin-checkbox-row">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
              <span>Mark as Featured Project</span>
            </label>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 20px' }}>
              {saving ? 'Saving...' : 'Save Project'}
            </button>
            <button type="button" className="btn-secondary" style={{ padding: '10px 18px' }} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Drag-and-Drop Reorderable Project List (Works on Mobile & Desktop) */}
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading projects...</p>
      ) : rows.length === 0 ? (
        <div className="admin-empty-box">
          <p style={{ color: 'var(--text-muted)' }}>No projects in database yet.</p>
        </div>
      ) : (
        <Reorder.Group
          axis="y"
          values={rows}
          onReorder={handleDragReorder}
          className="admin-reorder-list"
        >
          {rows.map((p, idx) => (
            <Reorder.Item
              key={p.id}
              value={p}
              className="admin-reorder-item"
            >
              <div className="admin-reorder-left">
                <div className="admin-drag-handle" title="Drag to reorder" aria-label="Drag to reorder">
                  <GripVertical size={18} />
                </div>

                <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', minWidth: '24px' }}>
                  #{idx + 1}
                </span>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                    <strong style={{ color: '#fff', fontSize: '0.96rem' }}>{p.name}</strong>
                    {p.is_featured && (
                      <span className="font-mono admin-badge" style={{ background: 'rgba(0, 242, 254, 0.14)', border: '1px solid rgba(0, 242, 254, 0.4)', color: '#67e8f9' }}>
                        Featured
                      </span>
                    )}
                    <span className={`font-mono admin-badge ${p.is_published ? 'published' : 'draft'}`}>
                      {p.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {p.category} • {p.status}
                  </div>
                </div>
              </div>

              <div className="admin-row-actions">
                <button type="button" className="admin-icon-btn" title="Move Up" disabled={idx === 0} onClick={() => moveItem(idx, -1)}>
                  <ArrowUp size={14} />
                </button>
                <button type="button" className="admin-icon-btn" title="Move Down" disabled={idx === rows.length - 1} onClick={() => moveItem(idx, 1)}>
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  title={p.is_featured ? 'Unmark Featured' : 'Mark as Featured'}
                  onClick={() => handleToggleFeatured(p)}
                >
                  <Star size={14} fill={p.is_featured ? '#00f2fe' : 'none'} color={p.is_featured ? '#00f2fe' : 'currentColor'} />
                </button>
                <button type="button" className="admin-icon-btn" title="Edit" onClick={() => handleEdit(p)}>
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  title={p.is_published ? 'Unpublish' : 'Publish'}
                  onClick={() => handleTogglePublish(p)}
                >
                  {p.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
                </button>
                <button type="button" className="admin-icon-btn danger" title="Delete" onClick={() => setDeleteTarget(p)}>
                  <Trash2 size={15} />
                </button>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Delete "${deleteTarget?.name}"? It will be removed from the public portfolio immediately.`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
