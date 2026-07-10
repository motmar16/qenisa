import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`} end>
          💕 Timeline
        </NavLink>
        <NavLink to="/harta" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
          🗺️ Harta
        </NavLink>
        <NavLink to="/album" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
          📸 Album
        </NavLink>
      </div>
    </nav>
  );
}
