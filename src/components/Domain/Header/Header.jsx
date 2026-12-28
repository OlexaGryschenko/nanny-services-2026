import { useCallback, useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import css from "./Header.module.css";
import { FiUser } from "react-icons/fi";
import { ThemeSwitcher } from "@/components/Domain/ThemeSwitcher/ThemeSwitcher";

export const Header = ({ onOpenAuth }) => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isHome = pathname === "/";

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEscapeKey(closeMenu, isMenuOpen);

  const burgerRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const observer = new ResizeObserver(() => {
      if (burgerRef.current && burgerRef.current.offsetParent === null) {
        setIsMenuOpen(false);
      }
    });

    observer.observe(document.documentElement);

    return () => {
      document.body.style.overflow = prevOverflow;
      observer.disconnect();
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("You have been logged out.");
      closeMenu();
    } catch {
      toast.error("Failed to log out. Please try again.");
    }
  };

  const handleAuthClick = (mode) => {
    closeMenu();
    onOpenAuth(mode);
  };

  const getNavLinkClass = ({ isActive }) =>
    `${css.navLink} ${isActive ? css.navLinkActive : ""}`;

  return (
    <header
      className={`${css.header} ${isHome ? css.headerHome : css.headerSolid}`}
    >
      <div className={css.container}>
        <Link
          to="/"
          className={css.logo}
          aria-label="Nanny.Services home"
          onClick={closeMenu}
        >
          <svg
            width="180"
            height="28"
            viewBox="0 0 180 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <text
              x="0"
              y="22"
              fill="#fbfbfb"
              fontFamily="var(--font-family)"
              fontSize="24"
              fontWeight="500"
              letterSpacing="-0.02em"
            >
              Nanny.Services
            </text>
          </svg>
        </Link>

        {/* Десктопное меню */}
        <div className={css.rightGroup}>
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
          <ThemeSwitcher />

          <div className={css.actions}>
            {user ? (
              <>
                <div className={css.userInfo}>
                  <span className={css.userIcon} aria-hidden="true">
                    <FiUser size={24} />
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
                  onClick={() => handleAuthClick("login")}
                >
                  Log In
                </button>
                <button
                  type="button"
                  className={css.registerBtn}
                  onClick={() => handleAuthClick("register")}
                >
                  Registration
                </button>
              </>
            )}
          </div>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className={`${css.burgerBtn} ${isMenuOpen ? css.burgerOpen : ""}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span className={css.burgerLine} />
          <span className={css.burgerLine} />
          <span className={css.burgerLine} />
        </button>
      </div>

      {isMenuOpen && (
        <div className={css.mobileMenu}>
          <nav className={css.mobileNav} aria-label="Mobile navigation">
            <NavLink to="/" className={getNavLinkClass} onClick={closeMenu} end>
              Home
            </NavLink>
            <NavLink
              to="/nannies"
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              Nannies
            </NavLink>
            {user && (
              <NavLink
                to="/favorites"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Favorites
              </NavLink>
            )}
          </nav>
          <ThemeSwitcher />

          <div className={css.mobileActions}>
            {user ? (
              <>
                <div className={css.userInfo}>
                  <span className={css.userIcon} aria-hidden="true">
                    <FiUser size={24} />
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
                  onClick={() => handleAuthClick("login")}
                >
                  Log In
                </button>
                <button
                  type="button"
                  className={css.registerBtn}
                  onClick={() => handleAuthClick("register")}
                >
                  Registration
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
