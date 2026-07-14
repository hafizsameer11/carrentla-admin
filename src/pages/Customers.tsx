import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { api } from '../api';
import { CustomerRow } from '../types';

export function CustomersPage() {
  const [query, setQuery] = useState('');
  const [rows, setRows] = useState<CustomerRow[]>([]);
  const [error, setError] = useState('');

  const load = (q: string) => {
    api
      .get<CustomerRow[]>(`/admin/customers?q=${encodeURIComponent(q)}`)
      .then(setRows)
      .catch((e) => setError(e.message));
  };

  useEffect(() => {
    const t = setTimeout(() => load(query), 250);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <div>
      <h1 className="page-title">Customer records</h1>
      <div className="field">
        <input
          placeholder="Search by name, email, booking ref or registration…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Inspections</th>
              <th>Accidents</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone ?? '—'}</td>
                <td>{c._count.inspections}</td>
                <td>{c._count.accidents}</td>
                <td>
                  <Link to={`/customers/${c.id}`}>View</Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="muted">
                  No customers found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
