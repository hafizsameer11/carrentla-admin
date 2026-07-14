import { useEffect, useState } from 'react';

import { api } from '../api';
import { AdSlot } from '../types';

const PLACEMENTS: AdSlot['placement'][] = ['HOME', 'EVIDENCE', 'WHAT_TO_DO', 'RETURN'];

export function AdsPage() {
  const [ads, setAds] = useState<AdSlot[]>([]);
  const [placement, setPlacement] = useState<AdSlot['placement']>('HOME');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [ctaLabel, setCtaLabel] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [sponsor, setSponsor] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get<AdSlot[]>('/ads/all').then(setAds).catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    setError('');
    if (!title) {
      setError('Title is required.');
      return;
    }
    try {
      await api.post('/ads', { placement, title, subtitle, ctaLabel, targetUrl, sponsor, active: true });
      setTitle('');
      setSubtitle('');
      setCtaLabel('');
      setTargetUrl('');
      setSponsor('');
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Create failed');
    }
  };

  const toggle = async (ad: AdSlot) => {
    await api.put(`/ads/${ad.id}`, { active: !ad.active });
    load();
  };

  const remove = async (ad: AdSlot) => {
    await api.del(`/ads/${ad.id}`);
    load();
  };

  return (
    <div>
      <h1 className="page-title">Advertising</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h2>Active inventory</h2>
          <table>
            <thead>
              <tr>
                <th>Placement</th>
                <th>Title</th>
                <th>Impressions/Clicks</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {ads.map((ad) => (
                <tr key={ad.id}>
                  <td>{ad.placement}</td>
                  <td>{ad.title}</td>
                  <td>{ad._count?.events ?? 0}</td>
                  <td>
                    <span className={`badge ${ad.active ? 'active' : 'inactive'}`}>{ad.active ? 'Active' : 'Paused'}</span>
                  </td>
                  <td>
                    <div className="row">
                      <button className="secondary" onClick={() => toggle(ad)}>
                        {ad.active ? 'Pause' : 'Activate'}
                      </button>
                      <button className="danger" onClick={() => remove(ad)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {ads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="muted">
                    No ads yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Create house ad</h2>
          <div className="field">
            <label>Placement</label>
            <select value={placement} onChange={(e) => setPlacement(e.target.value as AdSlot['placement'])}>
              {PLACEMENTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label>Subtitle</label>
            <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
          <div className="field">
            <label>CTA label</label>
            <input value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} />
          </div>
          <div className="field">
            <label>Target URL</label>
            <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} />
          </div>
          <div className="field">
            <label>Sponsor</label>
            <input value={sponsor} onChange={(e) => setSponsor(e.target.value)} />
          </div>
          <button onClick={create}>Create ad</button>
          {error ? <p className="error">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
