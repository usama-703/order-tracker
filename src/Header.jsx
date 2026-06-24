export default function Header({ title, subtitle, onMenuClick, actions }) {
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuClick} aria-label="Open menu">
          ☰
        </button>
        <div>
          <h2 className="header__title">{title}</h2>
          {subtitle && <p className="header__subtitle">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="header__actions">{actions}</div>}
    </header>
  );
}
