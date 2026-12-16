import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Globe, EyeOff } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DataTable from '../components/DataTable';
import UploadComponent from '../components/UploadComponent';
import ConfirmDialog from '../components/ConfirmDialog';
import {
  getAchievementsAdmin,
  saveAchievement,
  deleteAchievement,
  saveTraining,
  deleteTraining
} from '../../services/portfolioService';
import { usePortfolio } from '../../context/PortfolioContext';

const emptyAch = {
  title: '',
  organization: '',
  achievement_date: '',
  description: '',
  document_url: '',
  storage_path: '',
  display_order: 1,
  is_published: true
};

const emptyTrn = {
  name: '',
  organization: '',
  duration: '',
  description: '',
  highlightsText: '',
  topicsText: '',
  certificate_url: '',
  storage_path: '',
  display_order: 1,
  is_published: true
};

export default function AchievementManager() {
  const { refreshPortfolio } = usePortfolio();
  const [achievements, setAchievements] = useState([]);
  const [training, setTraining] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [achForm, setAchForm] = useState(emptyAch);
  const [editingAchId, setEditingAchId] = useState(null);
  const [showAchForm, setShowAchForm] = useState(false);

  const [trnForm, setTrnForm] = useState(emptyTrn);
  const [editingTrnId, setEditingTrnId] = useState(null);
  const [showTrnForm, setShowTrnForm] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getAchievementsAdmin();
      setAchievements(res.achievements);
      setTraining(res.training);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveAch = async (e) => {
    e.preventDefault();
    if (!achForm.title.trim() || !achForm.organization.trim()) {
      setError('Achievement title and organization are required.');
      return;
    }
    setError('');
    await saveAchievement(achForm, editingAchId);
    setShowAchForm(false);
    setEditingAchId(null);
    setAchForm(emptyAch);
    await loadData();
    await refreshPortfolio();
  };

  const handleSaveTrn = async (e) => {
    e.preventDefault();
    if (!trnForm.name.trim() || !trnForm.organization.trim()) {
      setError('Training name and organization are required.');
      return;
    }
    setError('');
    await saveTraining(
      {
        name: trnForm.name.trim(),
        organization: trnForm.organization.trim(),
        duration: trnForm.duration.trim(),
        description: trnForm.description.trim(),
        highlights: trnForm.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
        topics: trnForm.topicsText.split(',').map((s) => s.trim()).filter(Boolean),
        certificate_url: trnForm.certificate_url || null,
        storage_path: trnForm.storage_path || null,
        display_order: Number(trnForm.display_order) || 1,
        is_published: Boolean(trnForm.is_published)
      },
      editingTrnId
    );
    setShowTrnForm(false);
    setEditingTrnId(null);
    setTrnForm(emptyTrn);
    await loadData();
    await refreshPortfolio();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === 'ach') {
      await deleteAchievement(deleteTarget.item.id, deleteTarget.item.title);
    } else {
      await deleteTraining(deleteTarget.item.id, deleteTarget.item.name);
    }
    setDeleteTarget(null);
    await loadData();
    await refreshPortfolio();
  };

  return (
    <AdminLayout title="Achievements & Training">
      {error && <div className="admin-alert error" style={{ marginBottom: '16px' }}>{error}</div>}

      {/* Achievements Section */}
      <div className="admin-page-toolbar">
        <h2 style={{ fontSize: '1.15rem', color: '#fff' }}>Achievements</h2>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          onClick={() => {
            setEditingAchId(null);
            setAchForm(emptyAch);
            setShowAchForm((s) => !s);
          }}
        >
          <Plus size={15} />
          <span>{showAchForm ? 'Close' : 'Add Achievement'}</span>
        </button>
      </div>

      {showAchForm && (
        <form onSubmit={handleSaveAch} className="admin-panel-card" style={{ marginBottom: '22px' }}>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Achievement Title *</label>
              <input className="form-input" value={achForm.title} onChange={(e) => setAchForm({ ...achForm, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Issuing Organization *</label>
              <input className="form-input" value={achForm.organization} onChange={(e) => setAchForm({ ...achForm, organization: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" value={achForm.achievement_date} onChange={(e) => setAchForm({ ...achForm, achievement_date: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" style={{ minHeight: '80px' }} value={achForm.description} onChange={(e) => setAchForm({ ...achForm, description: e.target.value })} />
          </div>
          <div className="form-group">
            <UploadComponent
              bucket="documents"
              folder="achievements"
              label="Upload Supporting Document (Optional)"
              onUploaded={(res) => setAchForm((prev) => ({ ...prev, storage_path: res.storagePath, document_url: res.url || '' }))}
            />
          </div>
          <label className="admin-checkbox-row">
            <input type="checkbox" checked={achForm.is_published} onChange={(e) => setAchForm({ ...achForm, is_published: e.target.checked })} />
            <span>Publish on public portfolio</span>
          </label>
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button type="submit" className="btn-primary" style={{ padding: '9px 18px' }}>Save Achievement</button>
          </div>
        </form>
      )}

      {!loading && (
        <DataTable
          columns={[
            { key: 'title', label: 'Title' },
            { key: 'organization', label: 'Organization' },
            { key: 'achievement_date', label: 'Date' },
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
          rows={achievements}
          renderActions={(item) => (
            <>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => {
                  setEditingAchId(item.id);
                  setAchForm({ ...emptyAch, ...item });
                  setShowAchForm(true);
                }}
              >
                <Edit3 size={15} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={async () => {
                  await saveAchievement({ is_published: !item.is_published }, item.id);
                  await loadData();
                  await refreshPortfolio();
                }}
              >
                {item.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" onClick={() => setDeleteTarget({ kind: 'ach', item })}>
                <Trash2 size={15} />
              </button>
            </>
          )}
        />
      )}

      {/* Training Section */}
      <div className="admin-page-toolbar" style={{ marginTop: '34px' }}>
        <h2 style={{ fontSize: '1.15rem', color: '#fff' }}>Training &amp; Coursework</h2>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          onClick={() => {
            setEditingTrnId(null);
            setTrnForm(emptyTrn);
            setShowTrnForm((s) => !s);
          }}
        >
          <Plus size={15} />
          <span>{showTrnForm ? 'Close' : 'Add Training'}</span>
        </button>
      </div>

      {showTrnForm && (
        <form onSubmit={handleSaveTrn} className="admin-panel-card" style={{ marginBottom: '22px' }}>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Training Name *</label>
              <input className="form-input" value={trnForm.name} onChange={(e) => setTrnForm({ ...trnForm, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Organization *</label>
              <input className="form-input" value={trnForm.organization} onChange={(e) => setTrnForm({ ...trnForm, organization: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Duration / Date</label>
              <input className="form-input" value={trnForm.duration} onChange={(e) => setTrnForm({ ...trnForm, duration: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" style={{ minHeight: '70px' }} value={trnForm.description} onChange={(e) => setTrnForm({ ...trnForm, description: e.target.value })} />
          </div>
          <div className="admin-form-grid">
            <div className="form-group">
              <label className="form-label">Highlights (one per line)</label>
              <textarea className="form-textarea" style={{ minHeight: '90px' }} value={trnForm.highlightsText} onChange={(e) => setTrnForm({ ...trnForm, highlightsText: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Topics Covered (comma-separated)</label>
              <textarea className="form-textarea" style={{ minHeight: '90px' }} value={trnForm.topicsText} onChange={(e) => setTrnForm({ ...trnForm, topicsText: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <UploadComponent
              bucket="certificates"
              folder="training"
              label="Upload Supporting Certificate (Optional)"
              onUploaded={(res) => setTrnForm((prev) => ({ ...prev, storage_path: res.storagePath, certificate_url: res.url || '' }))}
            />
          </div>
          <label className="admin-checkbox-row">
            <input type="checkbox" checked={trnForm.is_published} onChange={(e) => setTrnForm({ ...trnForm, is_published: e.target.checked })} />
            <span>Publish on public portfolio</span>
          </label>
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button type="submit" className="btn-primary" style={{ padding: '9px 18px' }}>Save Training</button>
          </div>
        </form>
      )}

      {!loading && (
        <DataTable
          columns={[
            { key: 'name', label: 'Training' },
            { key: 'organization', label: 'Organization' },
            { key: 'duration', label: 'Duration' },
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
          rows={training}
          renderActions={(item) => (
            <>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => {
                  setEditingTrnId(item.id);
                  setTrnForm({
                    ...emptyTrn,
                    ...item,
                    highlightsText: Array.isArray(item.highlights) ? item.highlights.join('\n') : '',
                    topicsText: Array.isArray(item.topics) ? item.topics.join(', ') : ''
                  });
                  setShowTrnForm(true);
                }}
              >
                <Edit3 size={15} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={async () => {
                  await saveTraining({ is_published: !item.is_published }, item.id);
                  await loadData();
                  await refreshPortfolio();
                }}
              >
                {item.is_published ? <EyeOff size={15} /> : <Globe size={15} />}
              </button>
              <button type="button" className="admin-icon-btn danger" onClick={() => setDeleteTarget({ kind: 'trn', item })}>
                <Trash2 size={15} />
              </button>
            </>
          )}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Confirm Delete"
        message="Delete this entry permanently?"
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
