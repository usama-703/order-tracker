import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from './constants';
import { useApp } from './AppContext';
export default function Sidebar({ isOpen, onClose }) {
  const { settings } = useApp();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <span className="sidebar__logo">🎨</span>
          <div>
            <h1 className="sidebar__title">
              {settings.businessName || 'Order Tracker'}
            </h1>
            <p className="sidebar__subtitle">Order Tracker</p>
          </div>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              onClick={onClose}
            >
              <span className="sidebar__icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <p className="sidebar__business">{settings.businessName}</p>
          <p className="sidebar__version">v1.0 · Local Storage</p>
        </div>
      </aside>
    </>
  );
}
