import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Globe, EyeOff } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DataTable from '../components/DataTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { getAllSkillsAdmin, saveSkill, deleteSkill } from '../../services/skillService';
import { usePortfolio } from '../../context/PortfolioContext';

const emptySkill = {
  name: '',
  category: 'AI',
  tag: 'Core',
  description: '',
  icon: 'Cpu',
  display_order: 1,
  is_published: true
};

export default function SkillsManager() {
  const { refreshPortfolio } = usePortfolio();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptySkill);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      setRows(await getAllSkillsAdmin());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (skill) => {
    setEditingId(skill.id);
    setForm({
      name: skill.name || '',
      category: skill.category || 'AI',
      tag: skill.tag || 'Core',
      description: skill.description || '',
      icon: skill.icon || 'Cpu',
      display_order: skill.display_order || 1,
      is_published: Boolean(skill.is_published)
    });
    setShowForm(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim()) {
      setError('Skill name and category are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await saveSkill(form, editingId);
      setShowForm(false);
      setEditingId(null);
      setForm(emptySkill);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (skill) => {
    try {
      await saveSkill({ is_published: !skill.is_published }, skill.id);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteSkill(deleteTarget.id, deleteTarget.name);
      setDeleteTarget(null);
      await loadData();
      await refreshPortfolio();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout title="Skills Management">
      <div className="admin-page-toolbar">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Add, edit, reorder, or categorize skills without percentage bars.
        </p>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '9px 16px', fontSize: '0.84rem' }}
          onClick={() => {
            setEditingId(null);
            setForm(emptySkill);
            setShowForm((s) => !s);
          }}
        >
          <Plus size={16} />
          <span>{showForm ? 'Close Form' : 'Add Skill'}</span>
        </button>
      </div>

      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}

      {showForm && (
        <form onSubmit={handleSave} className="admin-panel-card" style={{ marginBottom: '24px' }}>
          <h2 className="admin-panel-heading">{editingId ? 'Edit Skill' : 'Add Skill'}</h2>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Skill Name *</label>
              <input
                className="form-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Prompt Engineering"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category (Editable) *</label>
              <input
                className="form-input"
                list="skill-category-suggestions"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="AI, Digital Marketing, Web, Professional"
              />
              <datalist id="skill-category-suggestions">
                <option value="AI" />
                <option value="Digital Marketing" />
                <option value="Web" />
                <option value="Professional" />
              </datalist>
            </div>

            <div className="form-group">
              <label className="form-label">Badge Label</label>
              <input
                className="form-input"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                placeholder="Core / Applied / Foundation / Exploring"
              />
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
            <label className="form-label">Optional Description</label>
            <input
              className="form-input"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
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
              {saving ? 'Saving...' : 'Save Skill'}
            </button>
            <button type="button" className="btn-secondary" style={{ padding: '10px 18px' }} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading skills...</p>
      ) : (
        <DataTable
          columns={[
            { key: 'name', label: 'Skill' },
            { key: 'category', label: 'Category' },
            { key: 'tag', label: 'Label' },
            { key: 'display_order', label: 'Order' },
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
          renderActions={(skill) => (
            <>
              <button type="button" className="admin-icon-btn" title="Edit" onClick={() => handleEdit(skill)}>
                <Edit3 size={15} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                title={skill.is_published ? 'Unpublish' : 'Publish'}
                onClick={() => handleTogglePublish(skill)}
              >
                {skill.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" title="Delete" onClick={() => setDeleteTarget(skill)}>
                <Trash2 size={15} />
              </button>
            </>
          )}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Skill"
        message={`Delete skill "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
