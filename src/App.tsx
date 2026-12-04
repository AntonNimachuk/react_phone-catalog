import classNames from 'classnames';
import { NavLink, Outlet, useSearchParams } from 'react-router-dom';

import './App.scss';

export const App = () => {
  const [searchParams] = useSearchParams();

  return (
    <div data-cy="app">
      <nav
        data-cy="nav"
        className="navbar is-fixed-top has-shadow"
        role="navigation"
        aria-label="main navigation"
      >
        <div className="container">
          <div className="navbar-brand">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              HOME
            </NavLink>

            <NavLink
              to={{
                pathname: '/phones',
                search: searchParams.toString(),
              }}
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              PHONES
            </NavLink>

            <NavLink
              to={{
                pathname: '/tablets',
                search: searchParams.toString(),
              }}
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              TABLETS
            </NavLink>

            <NavLink
              to={{
                pathname: '/accessories',
                search: searchParams.toString(),
              }}
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              ACCESSORIES
            </NavLink>

            <NavLink
              to={{
                pathname: '/cart',
                search: searchParams.toString(),
              }}
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              FAVORITESPAGE
            </NavLink>

            <NavLink
              to={{
                pathname: '/favorites',
                search: searchParams.toString(),
              }}
              className={({ isActive }) =>
                classNames('navbar-item', {
                  'has-background-grey-lighter': isActive,
                })
              }
            >
              CARTPAGE
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="section">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
