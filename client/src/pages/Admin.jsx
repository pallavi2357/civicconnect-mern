import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { adminApi } from '../api/endpoints';
import { toast } from '../components/Toaster.jsx';

const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
const CATS = ['Pothole', 'Garbage', 'Streetlight', 'Water Leakage', 'Damaged Road', 'Drainage', 'Other'];

export default function Admin() {
  const [filters, setFilters] = useState({ status: '', category: '', q: '' });
  const [state, setState] = useState({ loading: true, error: '', issues: [] });

  const load = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    adminApi
      .list(filters)
      .then((d) => setState({ loading: false, error: '', issues: d.issues }))
      .catch((e) => setState({ loading: false, error: e.message, issues: [] }));
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id, status) => {
    const note = window.prompt(`Add an optional note for "${status}":`, '');
    if (note === null) return; // cancelled
    try {
      await adminApi.setStatus(id, { status, note });
      toast(`Marked as ${status}`, 'success');
      load();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1 className="page__title">Admin · All issues</h1>
          <p className="page__sub">Filter, review, and update issue statuses.</p>
        </div>
        <Link to="/admin/dashboard" className="btn btn--ghost">View dashboard</Link>
      </div>

      <div className="filters card">
        <select value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={filters.category} onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}>
          <option value="">All categories</option>
          {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          placeholder="Search title…"
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
        />
      </div>

      {state.loading ? (
        <div className="loading">Loading…</div>
      ) : state.error ? (
        <div className="empty">Couldn’t load: {state.error}</div>
      ) : state.issues.length === 0 ? (
        <div className="empty">No issues match these filters.</div>
      ) : (
        <div className="table-wrap card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th><th>Category</th><th>Reporter</th>
                <th>Reported</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {state.issues.map((i) => (
                <tr key={i._id}>
                  <td><Link to={`/issues/${i._id}`}>{i.title}</Link></td>
                  <td>{i.category}</td>
                  <td>{i.reporter?.name}</td>
                  <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                  <td><StatusBadge status={i.status} /></td>
                  <td>
                    <select
                      value=""
                      onChange={(e) => e.target.value && updateStatus(i._id, e.target.value)}
                    >
                      <option value="">Set status…</option>
                      {STATUSES.filter((s) => s !== i.status).map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
