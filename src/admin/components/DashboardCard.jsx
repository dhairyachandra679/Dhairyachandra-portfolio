import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardCard({ title, value, subtitle, icon: Icon, accent = 'cyan' }) {
  const accentColor =
    accent === 'purple' ? '#c084fc' :
    accent === 'pink' ? '#f472b6' :
    accent === 'emerald' ? '#6ee7b7' : '#00f2fe';

  return (
    <motion.div
      className="admin-stat-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div>
          <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
            {value}
          </div>
        </div>
        {Icon && (
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '11px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: accentColor
            }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>
      {subtitle && (
        <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '10px' }}>
          {subtitle}
        </div>
      )}
    </motion.div>
  );
}
