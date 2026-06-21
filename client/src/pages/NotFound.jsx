import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="page empty">
      <h1>404</h1>
      <p>This page doesn&apos;t exist.</p>
      <Link to="/" className="btn btn--primary">Back home</Link>
    </div>
  );
}
