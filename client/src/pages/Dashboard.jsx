import { useEffect, useState } from 'react';
import { adminApi } from '../api/endpoints';

export default function Dashboard() {
  const [state, setState] = useState({ loading: true, error: '', data: null });

  useEffect(() => {
    adminApi
      .stats()
      .then((data) => setState({ loading: false, error: '', data }))
      .catch((e) => setState({ loading: false, error: e.message, data: null }));
  }, []);

  if (state.loading) return <div className="loading">Loading dashboard…</div>;
  if (state.error) return <div className="empty">Couldn’t load: {state.error}</div>;

  const { total, byStatus, byCategory } = state.data;
  const max = Math.max(1, ...byCategory.map((b) => b.count));

  return (
    <div className="page">
      <h1 className="page__title">Dashboard</h1>
      <p className="page__sub">A quick view of community activity.</p>

      <div className="stat-grid">
        <div className="stat card">
          <span className="stat__label">Total reports</span>
          <span className="stat__value">{total}</span>
        </div>
        {byStatus.map((s) => (
          <div key={s._id} className="stat card">
            <span className="stat__label">{s._id}</span>
            <span className="stat__value">{s.count}</span>
          </div>
        ))}
      </div>

      <section className="card chart">
        <h2>Reports by category</h2>
        <ul className="bars">
          {byCategory.map((b) => (
            <li key={b._id} className="bars__row">
              <span className="bars__label">{b._id}</span>
              <span className="bars__track">
                <span className="bars__fill" style={{ width: `${(b.count / max) * 100}%` }} />
              </span>
              <span className="bars__value">{b.count}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
