import { useEffect, useState } from 'react';

import { api } from '../api';
import { ProcedureDef } from '../types';

const TEMPLATE = `<procedure id="new-procedure" icon="help-circle-outline" title="New Procedure" subtitle="Describe the situation">
  <step order="1" type="text" title="First step">Explain what to do.</step>
  <step order="2" type="image" required="true" title="Take a photo">Capture evidence.</step>
  <step order="3" type="confirmation" title="Confirm">Confirm the step is complete.</step>
</procedure>`;

export function ProceduresPage() {
  const [defs, setDefs] = useState<ProcedureDef[]>([]);
  const [selected, setSelected] = useState<ProcedureDef | null>(null);
  const [procId, setProcId] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [icon, setIcon] = useState('help-circle-outline');
  const [xml, setXml] = useState(TEMPLATE);
  const [active, setActive] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get<ProcedureDef[]>('/procedures').then(setDefs).catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const edit = (d: ProcedureDef) => {
    setSelected(d);
    setProcId(d.procId);
    setTitle(d.title);
    setSubtitle(d.subtitle ?? '');
    setIcon(d.icon ?? 'help-circle-outline');
    setXml(d.xml);
    setActive(d.active);
    setMessage('');
  };

  const reset = () => {
    setSelected(null);
    setProcId('');
    setTitle('');
    setSubtitle('');
    setIcon('help-circle-outline');
    setXml(TEMPLATE);
    setActive(true);
  };

  const validXml = xml.includes('<procedure') && xml.includes('</procedure>');

  const save = async () => {
    setError('');
    setMessage('');
    if (!procId || !validXml) {
      setError('A procedure id and valid <procedure> XML are required.');
      return;
    }
    try {
      await api.put(`/procedures/${procId}`, { title, subtitle, icon, xml, active });
      setMessage('Saved.');
      reset();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed');
    }
  };

  return (
    <div>
      <h1 className="page-title">Procedure management</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h2>Procedures</h2>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {defs.map((d) => (
                <tr key={d.id}>
                  <td>{d.title}</td>
                  <td>
                    <span className={`badge ${d.active ? 'active' : 'inactive'}`}>{d.active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td>
                    <button className="secondary" onClick={() => edit(d)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {defs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="muted">
                    No procedures yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
          <button className="secondary" style={{ marginTop: 12 }} onClick={reset}>
            + New procedure
          </button>
        </div>

        <div className="card">
          <h2>{selected ? `Edit: ${selected.title}` : 'Create procedure'}</h2>
          <div className="field">
            <label>Procedure ID</label>
            <input value={procId} onChange={(e) => setProcId(e.target.value)} disabled={!!selected} placeholder="e.g. puncture" />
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
            <label>Icon (Ionicons name)</label>
            <input value={icon} onChange={(e) => setIcon(e.target.value)} />
          </div>
          <div className="field">
            <label>XML definition</label>
            <textarea value={xml} onChange={(e) => setXml(e.target.value)} />
            <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
              {validXml ? '✓ Looks valid' : '⚠ Must contain a <procedure>…</procedure> block'}
            </div>
          </div>
          <div className="field row">
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} style={{ width: 'auto' }} />
            <label style={{ margin: 0 }}>Active</label>
          </div>
          <div className="row">
            <button onClick={save}>Save procedure</button>
            {selected ? (
              <button className="secondary" onClick={reset}>
                Cancel
              </button>
            ) : null}
          </div>
          {message ? <p style={{ color: 'var(--accent)' }}>{message}</p> : null}
          {error ? <p className="error">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
