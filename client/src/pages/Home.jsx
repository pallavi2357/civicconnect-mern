import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const STEPS = [
  { n: '01', title: 'Spot it', text: 'See a pothole, broken streetlight, or overflowing bin in your area.' },
  { n: '02', title: 'Snap & report', text: 'Open CivicConnect, fill a short form, attach a photo and location.' },
  { n: '03', title: 'Track it', text: 'Get updates as the municipal team moves it from Pending to Resolved.' },
];

const CATS = ['Pothole', 'Garbage', 'Streetlight', 'Water Leakage', 'Damaged Road', 'Drainage'];

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="home">
      <section className="hero">
        <div className="hero__text">
          <span className="hero__eyebrow">A civic service platform</span>
          <h1>Report local issues. Watch them get fixed.</h1>
          <p className="hero__lede">
            CivicConnect gives every citizen a direct line to their local authority.
            Submit a problem in under a minute and track it until it&apos;s resolved.
          </p>
          <div className="hero__cta">
            {user ? (
              <Link to="/report" className="btn btn--primary">Report an issue</Link>
            ) : (
              <>
                <Link to="/register" className="btn btn--primary">Create free account</Link>
                <Link to="/login" className="btn btn--ghost">I already have one</Link>
              </>
            )}
          </div>
        </div>
        <div className="hero__panel" aria-hidden>
          <div className="hero__panel-row">
            <span className="badge badge--pending">Pending</span>
            <strong>Pothole on 5th Ave</strong>
          </div>
          <div className="hero__panel-row">
            <span className="badge badge--progress">In Progress</span>
            <strong>Streetlight near park</strong>
          </div>
          <div className="hero__panel-row">
            <span className="badge badge--resolved">Resolved</span>
            <strong>Garbage pickup — Block C</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">How it works</h2>
        <div className="steps">
          {STEPS.map((s) => (
            <article key={s.n} className="step">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Categories we handle</h2>
        <ul className="cat-grid">
          {CATS.map((c) => (
            <li key={c} className="cat-grid__item">{c}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
