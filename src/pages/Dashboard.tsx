import { useEffect, useState } from 'react';

import { api } from '../api';
import { Stats } from '../types';

export function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<Stats>('/admin/stats').then(setStats).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p className="muted">Loading…</p>;

  const cards = [
    { label: 'Customers', value: stats.customers },
    { label: 'Inspections', value: stats.inspections },
    { label: 'Collections', value: stats.collections },
    { label: 'Returns', value: stats.returns },
    { label: 'Accidents', value: stats.accidents },
    { label: 'Procedures', value: stats.procedures },
    { label: 'Media items', value: stats.mediaCount },
  ];

  const maxUsage = Math.max(1, ...stats.procedureUsage.map((p) => p.count));

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <div className="grid">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Procedure usage</h2>
        {stats.procedureUsage.length === 0 ? (
          <p className="muted">No procedure submissions yet.</p>
        ) : (
          stats.procedureUsage.map((p) => (
            <div className="bar-row" key={p.title}>
              <div className="bar-label">{p.title}</div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(p.count / maxUsage) * 100}%` }} />
              </div>
              <div className="bar-value">{p.count}</div>
            </div>
          ))
        )}
      </div>

      <div className="card">
        <h2>Advertising performance</h2>
        {stats.adEvents.length === 0 ? (
          <p className="muted">No ad events recorded yet.</p>
        ) : (
          stats.adEvents.map((a) => (
            <div className="bar-row" key={a.type}>
              <div className="bar-label">{a.type}</div>
              <div className="bar-value">{a.count}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
