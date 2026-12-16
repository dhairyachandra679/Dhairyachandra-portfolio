import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2,
  Cpu,
  Award,
  FileText,
  CheckCircle2,
  Clock,
  Plus,
  Activity,
  User,
  Globe
} from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import DashboardCard from '../components/DashboardCard';
import { getDashboardOverview } from '../../services/portfolioService';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { adminProfile } = useAuth();
  const [stats, setStats] = useState({
    totalProjects: 0,
    publishedProjects: 0,
    totalSkills: 0,
    totalCertificates: 0,
    totalDocuments: 0,
    lastUpdate: null,
    recentLogs: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getDashboardOverview()
      .then((data) => {
        if (active) setStats(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const formattedLastUpdate = stats.lastUpdate
    ? new Date(stats.lastUpdate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : 'Synced';

  return (
    <AdminLayout title="Dashboard Overview">
      {/* 6 Overview Cards */}
      <div className="admin-stats-grid">
        <DashboardCard title="Total Projects" value={loading ? '—' : stats.totalProjects} subtitle="Portfolio concepts & live sites" icon={FolderGit2} accent="cyan" />
        <DashboardCard title="Published Projects" value={loading ? '—' : stats.publishedProjects} subtitle="Visible to public visitors" icon={CheckCircle2} accent="emerald" />
        <DashboardCard title="Total Skills" value={loading ? '—' : stats.totalSkills} subtitle="Across editable categories" icon={Cpu} accent="purple" />
        <DashboardCard title="Total Certificates" value={loading ? '—' : stats.totalCertificates} subtitle="Click-to-preview entries" icon={Award} accent="pink" />
        <DashboardCard title="Total Documents" value={loading ? '—' : stats.totalDocuments} subtitle="Resume & private files" icon={FileText} accent="cyan" />
        <DashboardCard title="Last Content Update" value={loading ? '—' : formattedLastUpdate} subtitle="Database timestamp" icon={Clock} accent="purple" />
      </div>

      {/* Quick Actions + Website Status + Admin Profile */}
      <div className="admin-two-col-grid" style={{ marginTop: '24px' }}>
        <div className="admin-panel-card">
          <h2 className="admin-panel-heading">Quick Actions</h2>
          <div className="admin-quick-actions">
            <Link to="/admin/projects" className="btn-primary" style={{ padding: '10px 16px', fontSize: '0.84rem' }}>
              <Plus size={15} />
              <span>Manage Projects</span>
            </Link>
            <Link to="/admin/certificates" className="btn-secondary" style={{ padding: '10px 16px', fontSize: '0.84rem' }}>
              <Award size={15} />
              <span>Upload Certificate</span>
            </Link>
            <Link to="/admin/documents" className="btn-secondary" style={{ padding: '10px 16px', fontSize: '0.84rem' }}>
              <FileText size={15} />
              <span>Replace Resume</span>
            </Link>
            <Link to="/admin/skills" className="btn-secondary" style={{ padding: '10px 16px', fontSize: '0.84rem' }}>
              <Cpu size={15} />
              <span>Edit Skills</span>
            </Link>
          </div>
        </div>

        <div className="admin-panel-card">
          <h2 className="admin-panel-heading">System &amp; Admin Status</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="admin-status-row">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <Globe size={16} color="#10b981" />
                Public Website Status
              </span>
              <span className="glass-pill font-mono" style={{ color: '#6ee7b7', borderColor: 'rgba(16,185,129,0.4)', fontSize: '0.72rem' }}>
                ONLINE &amp; SYNCED
              </span>
            </div>

            <div className="admin-status-row">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <User size={16} color="#00f2fe" />
                Signed-in Admin
              </span>
              <span className="font-mono" style={{ fontSize: '0.8rem', color: '#fff' }}>
                {adminProfile?.email || 'Administrator'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Logs */}
      <div className="admin-panel-card" style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Activity size={18} color="#00f2fe" />
          <h2 className="admin-panel-heading" style={{ marginBottom: 0 }}>Recent Admin Activity</h2>
        </div>

        {stats.recentLogs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            No recent activity logged yet. Any edits to certificates, projects, skills, or documents will appear here.
          </p>
        ) : (
          <div className="admin-activity-list">
            {stats.recentLogs.map((log) => (
              <div key={log.id} className="admin-activity-item">
                <div>
                  <span className="font-mono" style={{ color: 'var(--accent-cyan)', fontSize: '0.78rem', marginRight: '8px' }}>
                    [{log.entity_type}]
                  </span>
                  <strong style={{ color: '#fff', fontSize: '0.9rem' }}>{log.action}</strong>
                  {log.entity_label && (
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}> — {log.entity_label}</span>
                  )}
                </div>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
