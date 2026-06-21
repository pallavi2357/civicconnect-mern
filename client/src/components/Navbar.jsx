import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__logo" aria-hidden>◆</span>
          <span>CivicConnect</span>
        </Link>

        <button
          className="nav__burger"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/" end className="nav__link">Home</NavLink>
          {user && <NavLink to="/report" className="nav__link">Report</NavLink>}
          {user && <NavLink to="/my-issues" className="nav__link">My Issues</NavLink>}
          {user?.role === 'admin' && (
            <>
              <NavLink to="/admin" className="nav__link">Admin</NavLink>
              <NavLink to="/admin/dashboard" className="nav__link">Dashboard</NavLink>
            </>
          )}
          {!user && <NavLink to="/login" className="nav__link">Login</NavLink>}
          {!user && (
            <NavLink to="/register" className="nav__link nav__link--cta">
              Get started
            </NavLink>
          )}
          {user && (
            <button onClick={handleLogout} className="nav__link nav__logout">
              Logout ({user.name.split(' ')[0]})
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
