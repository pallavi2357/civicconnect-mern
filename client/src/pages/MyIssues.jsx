import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import IssueCard from '../components/IssueCard.jsx';
import { issueApi } from '../api/endpoints';

export default function MyIssues() {
  const [state, setState] = useState({ loading: true, error: '', issues: [] });

  useEffect(() => {
    issueApi
      .listMine()
      .then((d) => setState({ loading: false, error: '', issues: d.issues }))
      .catch((e) => setState({ loading: false, error: e.message, issues: [] }));
  }, []);

  if (state.loading) return <div className="loading">Loading your reports…</div>;
  if (state.error) return <div className="empty">Couldn’t load: {state.error}</div>;

  return (
    <div className="page">
      <div className="page__head">
        <div>
          <h1 className="page__title">My reports</h1>
          <p className="page__sub">All the issues you&apos;ve filed and their current status.</p>
        </div>
        <Link to="/report" className="btn btn--primary">New report</Link>
      </div>

      {state.issues.length === 0 ? (
        <div className="empty">
          <p>You haven&apos;t reported anything yet.</p>
          <Link to="/report" className="btn btn--ghost">File your first report</Link>
        </div>
      ) : (
        <div className="grid">
          {state.issues.map((i) => <IssueCard key={i._id} issue={i} />)}
        </div>
      )}
    </div>
  );
}
