import { useEffect, useState } from 'react';

import { api } from '../api';
import { Broker } from '../types';

const emptyForm = {
  code: '',
  name: '',
  emailAddress: '',
  detailsEmailAddress: '',
  logoUrl: '',
  logoWidth: '320',
  logoHeight: '80',
  active: true,
};

export function BrokersPage() {
  const [brokers, setBrokers] = useState<Broker[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const load = () => api.get<Broker[]>('/brokers/all').then(setBrokers).catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError('');
  };

  const startEdit = (broker: Broker) => {
    setEditingId(broker.id);
    setForm({
      code: broker.code,
      name: broker.name,
      emailAddress: broker.emailAddress,
      detailsEmailAddress: broker.detailsEmailAddress ?? '',
      logoUrl: broker.logoUrl ?? '',
      logoWidth: String(broker.logoWidth),
      logoHeight: String(broker.logoHeight),
      active: broker.active,
    });
    setError('');
  };

  const save = async () => {
    setError('');
    if (!/^\d{5}$/.test(form.code)) {
      setError('Broker code must be exactly 5 digits.');
      return;
    }
    if (!form.name.trim()) {
      setError('Broker name is required.');
      return;
    }
    if (!form.emailAddress.trim()) {
      setError('Booking agent email is required.');
      return;
    }

    const payload = {
      code: form.code,
      name: form.name.trim(),
      emailAddress: form.emailAddress.trim(),
      detailsEmailAddress: form.detailsEmailAddress.trim() || undefined,
      logoUrl: form.logoUrl.trim() || undefined,
      logoWidth: Number(form.logoWidth) || 320,
      logoHeight: Number(form.logoHeight) || 80,
      active: form.active,
    };

    try {
      if (editingId) {
        await api.put(`/brokers/${editingId}`, payload);
      } else {
        await api.post('/brokers', payload);
      }
      resetForm();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed');
    }
  };

  const toggle = async (broker: Broker) => {
    await api.put(`/brokers/${broker.id}`, { active: !broker.active });
    load();
  };

  const remove = async (broker: Broker) => {
    if (!window.confirm(`Delete broker ${broker.code} (${broker.name})?`)) return;
    await api.del(`/brokers/${broker.id}`);
    if (editingId === broker.id) resetForm();
    load();
  };

  return (
    <div>
      <h1 className="page-title">Brokers</h1>
      <p className="muted" style={{ marginTop: -12, marginBottom: 24 }}>
        Manage 5-digit broker codes used by the mobile app. Reports and payment metadata are tied to the booking agent
        email on each broker.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h2>Registered brokers</h2>
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Agent email</th>
                <th>Banner</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {brokers.map((broker) => (
                <tr key={broker.id}>
                  <td>
                    <strong>{broker.code}</strong>
                  </td>
                  <td>{broker.name}</td>
                  <td>{broker.emailAddress}</td>
                  <td>
                    {broker.logoWidth}×{broker.logoHeight}
                  </td>
                  <td>
                    <span className={`badge ${broker.active ? 'active' : 'inactive'}`}>
                      {broker.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="row">
                      <button className="secondary" onClick={() => startEdit(broker)}>
                        Edit
                      </button>
                      <button className="secondary" onClick={() => toggle(broker)}>
                        {broker.active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="danger" onClick={() => remove(broker)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {brokers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="muted">
                    No brokers yet. Create one using the form.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>{editingId ? 'Edit broker' : 'Add broker'}</h2>
          <div className="field">
            <label>5-digit broker code</label>
            <input
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.replace(/\D/g, '').slice(0, 5) })}
              placeholder="12345"
              maxLength={5}
            />
          </div>
          <div className="field">
            <label>Broker name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Test Broker Ltd" />
          </div>
          <div className="field">
            <label>Booking agent email (reports sent here)</label>
            <input
              type="email"
              value={form.emailAddress}
              onChange={(e) => setForm({ ...form, emailAddress: e.target.value })}
              placeholder="agent@broker.com"
            />
          </div>
          <div className="field">
            <label>Details email (optional CC)</label>
            <input
              type="email"
              value={form.detailsEmailAddress}
              onChange={(e) => setForm({ ...form, detailsEmailAddress: e.target.value })}
              placeholder="details@broker.com"
            />
          </div>
          <div className="field">
            <label>Banner image URL (optional)</label>
            <input
              value={form.logoUrl}
              onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
              placeholder="https://example.com/logo.png"
            />
          </div>
          <div className="row">
            <div className="field" style={{ flex: 1 }}>
              <label>Banner width (px)</label>
              <input value={form.logoWidth} onChange={(e) => setForm({ ...form, logoWidth: e.target.value })} />
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label>Banner height (px)</label>
              <input value={form.logoHeight} onChange={(e) => setForm({ ...form, logoHeight: e.target.value })} />
            </div>
          </div>
          <label className="row" style={{ marginBottom: 16, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              style={{ width: 'auto' }}
            />
            <span>Active (code can be used in the app)</span>
          </label>
          <div className="row">
            <button onClick={save}>{editingId ? 'Save changes' : 'Create broker'}</button>
            {editingId ? (
              <button className="secondary" onClick={resetForm}>
                Cancel
              </button>
            ) : null}
          </div>
          {error ? <p className="error">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
