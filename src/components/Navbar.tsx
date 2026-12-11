import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import './Navbar.css';

const WORK_PATHS = ['/case-studies', '/projects', '/made-with-hands'];

interface NavbarProps {
  hidden?: boolean;
}

export function Navbar({ hidden = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isWorkActive = WORK_PATHS.some((prefix) =>
    location.pathname.startsWith(prefix)
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`navbar${hidden ? ' navbar--hidden' : ''}`}
      aria-hidden={hidden || undefined}
    >
      <div className="navbar__inner container">
        <Link
          to="/"
          className="navbar__brand"
          onClick={closeMenu}
          aria-label={siteConfig.brandName}
        >
          <span className="navbar__brand-first">
            {siteConfig.heroNameFirst}
          </span>{' '}
          <span className="navbar__brand-last">
            {siteConfig.heroNameLast}
          </span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`navbar__hamburger ${menuOpen ? 'is-open' : ''}`} />
        </button>

        <nav
          className={`navbar__links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            Home
          </NavLink>
          <Link
            to="/case-studies"
            onClick={closeMenu}
            className={`navbar__link ${isWorkActive ? 'is-active' : ''}`}
          >
            Work
          </Link>
          <NavLink
            to="/experience"
            onClick={closeMenu}
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            Experience
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
