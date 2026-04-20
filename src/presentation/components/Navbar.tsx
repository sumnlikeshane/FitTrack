import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Moon, Sun, UserCircle2 } from 'lucide-react';
import { useTheme } from '../providers/ThemeContext';
import { useAuth } from '../../application/auth/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-left">
            <RouterLink to="/" className="navbar-brand">
              FitTrack
            </RouterLink>
            <div className="navbar-links" role="navigation" aria-label="Primary navigation">
              <RouterLink to="/" className={`navbar-link ${isActive('/') ? 'active' : ''}`}>Dashboard</RouterLink>
              <RouterLink to="/workout" className={`navbar-link ${isActive('/workout') ? 'active' : ''}`}>Workouts</RouterLink>
              <RouterLink to="/templates" className={`navbar-link ${isActive('/templates') ? 'active' : ''}`}>Routines</RouterLink>
              <RouterLink to="/exercises" className={`navbar-link ${isActive('/exercises') ? 'active' : ''}`}>Library</RouterLink>
              <RouterLink to="/nutrition" className={`navbar-link ${isActive('/nutrition') ? 'active' : ''}`}>Nutrition</RouterLink>
              <RouterLink to="/personal-bests" className={`navbar-link ${isActive('/personal-bests') ? 'active' : ''}`}>Personal Bests</RouterLink>
            </div>
          </div>

          <div className="navbar-actions">
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {user && (
              <div className="navbar-user">
                <div className="navbar-user-chip" title={user.email}>
                  <UserCircle2 size={14} aria-hidden="true" />
                  <span className="navbar-user-email">{user.email}</span>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                  <LogOut size={14} aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;