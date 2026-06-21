const STYLE = {
  Pending: 'badge--pending',
  'In Progress': 'badge--progress',
  Resolved: 'badge--resolved',
  Rejected: 'badge--rejected',
};
export default function StatusBadge({ status }) {
  return <span className={`badge ${STYLE[status] || ''}`}>{status}</span>;
}
