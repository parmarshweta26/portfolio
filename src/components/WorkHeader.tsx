import { NavLink } from 'react-router-dom';
import './WorkHeader.css';

export function WorkHeader() {
  return (
    <header className="work-header" data-editorial-reveal="work-header">
      <div className="container">
        <div className="work-header__title-block">
          <div className="eyebrow about-anim about-anim--eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            <span className="eyebrow__text">Selected work</span>
          </div>
          <h1 className="section-heading about-anim about-anim--heading">
            Ideas Brought{' '}
            <span className="section-heading__accent">to Life</span>
          </h1>
        </div>

        <nav className="work-tabs about-anim about-anim--tabs" aria-label="Work categories">
          <NavLink
            to="/case-studies"
            className={({ isActive }) =>
              `work-tabs__tab ${isActive ? 'is-active' : ''}`
            }
          >
            Case study
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `work-tabs__tab ${isActive ? 'is-active' : ''}`
            }
          >
            PROJECTS
          </NavLink>
          <NavLink
            to="/made-with-hands"
            className={({ isActive }) =>
              `work-tabs__tab ${isActive ? 'is-active' : ''}`
            }
          >
            Artisanal
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
