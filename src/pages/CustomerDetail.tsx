import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { api } from '../api';

type Media = { id: string; angle: string; kind: string; remoteUrl: string | null; timestamp: string };
type Inspection = { id: string; type: string; registration: string; bookingRef: string; submittedAt: string | null; media: Media[] };
type Accident = { id: string; reference: string; submittedAt: string };
type Procedure = { id: string; procedureTitle: string; submittedAt: string };
type CustomerDetail = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  inspections: Inspection[];
  accidents: Accident[];
  procedures: Procedure[];
};

export function CustomerDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState<CustomerDetail | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<CustomerDetail>(`/admin/customers/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">Loading…</p>;

  return (
    <div>
      <Link to="/customers" className="muted">
        ← Back to customers
      </Link>
      <h1 className="page-title" style={{ marginTop: 12 }}>
        {data.name}
      </h1>
      <div className="card">
        <h2>Contact</h2>
        <p className="muted">
          {data.email} · {data.phone ?? 'No phone'}
        </p>
      </div>

      <div className="card">
        <h2>Inspections ({data.inspections.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Registration</th>
              <th>Booking</th>
              <th>Media</th>
              <th>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {data.inspections.map((i) => (
              <tr key={i.id}>
                <td>{i.type}</td>
                <td>{i.registration}</td>
                <td>{i.bookingRef}</td>
                <td>{i.media.length}</td>
                <td>{i.submittedAt ? new Date(i.submittedAt).toLocaleString() : '—'}</td>
              </tr>
            ))}
            {data.inspections.length === 0 ? (
              <tr>
                <td colSpan={5} className="muted">
                  No inspections.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Accident reports ({data.accidents.length})</h2>
        {data.accidents.map((a) => (
          <div key={a.id} className="row" style={{ padding: '8px 0' }}>
            <span>{a.reference}</span>
            <span className="spacer" />
            <span className="muted">{new Date(a.submittedAt).toLocaleString()}</span>
          </div>
        ))}
        {data.accidents.length === 0 ? <p className="muted">None.</p> : null}
      </div>

      <div className="card">
        <h2>Procedures ({data.procedures.length})</h2>
        {data.procedures.map((p) => (
          <div key={p.id} className="row" style={{ padding: '8px 0' }}>
            <span>{p.procedureTitle}</span>
            <span className="spacer" />
            <span className="muted">{new Date(p.submittedAt).toLocaleString()}</span>
          </div>
        ))}
        {data.procedures.length === 0 ? <p className="muted">None.</p> : null}
      </div>
    </div>
  );
}
