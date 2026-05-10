import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">🏟️</span>
        <div className="navbar__title-group">
          <h1 className="navbar__title">SportCourt</h1>
          <span className="navbar__subtitle">Booking System</span>
        </div>
      </div>
      <div className="navbar__links">
        <NavLink to="/" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} end>
          <span className="navbar__link-icon">📊</span>
          Dashboard
        </NavLink>
        <NavLink to="/bookings" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
          <span className="navbar__link-icon">📋</span>
          Semua Booking
        </NavLink>
        <NavLink to="/booking/search" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
          <span className="navbar__link-icon">🔍</span>
          Cari By ID
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
