import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { issueApi } from '../api/endpoints';
import { UPLOADS_URL } from '../api/client';

export default function IssueDetail() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true, error: '', issue: null });

  useEffect(() => {
    issueApi
      .get(id)
      .then((d) => setState({ loading: false, error: '', issue: d.issue }))
      .catch((e) => setState({ loading: false, error: e.message, issue: null }));
  }, [id]);

  if (state.loading) return <div className="loading">Loading…</div>;
  if (state.error) return <div className="empty">Couldn’t load: {state.error}</div>;
  const issue = state.issue;

  return (
    <div className="page">
      <Link to="/my-issues" className="back">← Back to my reports</Link>
      <article className="detail">
        <header className="detail__head">
          <div>
            <span className="chip">{issue.category}</span>
            <h1>{issue.title}</h1>
            <p className="muted">📍 {issue.locationText}</p>
            <p className="muted">
              Reported by {issue.reporter?.name || 'You'} ·{' '}
              {new Date(issue.createdAt).toLocaleString()}
            </p>
          </div>
          <StatusBadge status={issue.status} />
        </header>

        {issue.photoUrl && (
          <img className="detail__photo" src={`${UPLOADS_URL}${issue.photoUrl}`} alt={issue.title} />
        )}

        <section className="detail__body">
          <h2>Description</h2>
          <p>{issue.description}</p>
        </section>

        <section className="detail__body">
          <h2>Status history</h2>
          <ol className="timeline">
            {issue.history.map((h, idx) => (
              <li key={idx} className="timeline__item">
                <StatusBadge status={h.status} />
                <div>
                  <p className="timeline__meta">
                    {new Date(h.changedAt).toLocaleString()}
                    {h.changedBy?.name ? ` · ${h.changedBy.name}` : ''}
                  </p>
                  {h.note && <p>{h.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </div>
  );
}
