import React from 'react';

/**
 * DataTable
 * Responsive table that renders a clean desktop table and automatically
 * switches to touch-friendly cards on mobile viewports.
 */
export default function DataTable({ columns, rows, renderActions, emptyMessage = 'No records found.' }) {
  if (!rows || rows.length === 0) {
    return (
      <div className="admin-empty-box">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrapper">
      {/* Desktop Table */}
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {renderActions && <th style={{ textAlign: 'right' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {renderActions && (
                <td style={{ textAlign: 'right' }}>
                  <div className="admin-row-actions">{renderActions(row)}</div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="admin-mobile-cards">
        {rows.map((row) => (
          <div key={row.id} className="admin-mobile-card">
            {columns.map((col) => (
              <div key={col.key} className="admin-mobile-card-row">
                <span className="admin-mobile-card-label font-mono">{col.label}</span>
                <span className="admin-mobile-card-val">
                  {col.render ? col.render(row) : row[col.key]}
                </span>
              </div>
            ))}
            {renderActions && (
              <div className="admin-mobile-card-actions">
                {renderActions(row)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
