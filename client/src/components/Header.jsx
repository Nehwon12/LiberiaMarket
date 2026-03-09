import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/listings', label: 'Listings' },
  { to: '/post-ad', label: 'Post Ad' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/admin', label: 'Admin' },
];

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <Link to="/" className="logo">LibMarket</Link>
      <nav className="nav">
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        {user ? (
          <>
            <span className="user-pill">{user.fullName}</span>
            <button onClick={logout} className="btn btn-ghost">Logout</button>
          </>
        ) : (
          <Link className="btn btn-primary" to="/auth">Login</Link>
        )}
      </div>
    </header>
  );
};
