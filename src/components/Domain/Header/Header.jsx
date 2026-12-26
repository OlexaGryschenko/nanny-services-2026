import { NavLink, Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import css from './Header.module.css';

export const Header = ({ onOpenAuth }) => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const isHome = pathname === '/';

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('You have been logged out.');
    } catch {
      toast.error('Failed to log out. Please try again.');
    }
  };

  const getNavLinkClass = ({ isActive }) =>
    `${css.navLink} ${isActive ? css.navLinkActive : ''}`;

  return (
    <header className={`${css.header} ${isHome ? css.headerHome : css.headerSolid}`}>
      <div className={css.container}>
        <Link to="/" className={css.logo}>
          Nanny.Services
        </Link>

        <nav className={css.nav} aria-label="Main navigation">
          <NavLink to="/" className={getNavLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/nannies" className={getNavLinkClass}>
            Nannies
          </NavLink>
          {user && (
            <NavLink to="/favorites" className={getNavLinkClass}>
              Favorites
            </NavLink>
          )}
        </nav>

        <div className={css.actions}>
          {user ? (
            <>
              <div className={css.userInfo}>
                <span className={css.userIcon} aria-hidden="true">
                  👤
                </span>
                <span className={css.userName}>
                  {user.displayName || user.email}
                </span>
              </div>
              <button
                type="button"
                className={css.logoutBtn}
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={css.loginBtn}
                onClick={() => onOpenAuth('login')}
              >
                Log In
              </button>
              <button
                type="button"
                className={css.registerBtn}
                onClick={() => onOpenAuth('register')}
              >
                Registration
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};