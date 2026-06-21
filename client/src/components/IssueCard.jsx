import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { UPLOADS_URL } from '../api/client';

export default function IssueCard({ issue }) {
  return (
    <Link to={`/issues/${issue._id}`} className="card issue-card">
      <div className="issue-card__media">
        {issue.photoUrl ? (
          <img src={`${UPLOADS_URL}${issue.photoUrl}`} alt={issue.title} loading="lazy" />
        ) : (
          <div className="issue-card__placeholder">No photo</div>
        )}
      </div>
      <div className="issue-card__body">
        <div className="issue-card__top">
          <span className="chip">{issue.category}</span>
          <StatusBadge status={issue.status} />
        </div>
        <h3 className="issue-card__title">{issue.title}</h3>
        <p className="issue-card__meta">📍 {issue.locationText}</p>
        <p className="issue-card__meta">
          Reported {new Date(issue.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}
