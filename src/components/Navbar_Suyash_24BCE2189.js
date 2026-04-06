/* Navbar Component - Suyash | 24BCE2189 */
import React from 'react';

const PORTFOLIO_URL_SUYASH = process.env.PUBLIC_URL + '/portfolio.html';

function Navbar_Suyash_24BCE2189({
  currentPage,
  setCurrentPage,
  watchlistCount,
  user,
  onLogout,
  theme,
  onToggleTheme,
  watchCoins,
  notificationCount,
  onOpenNotifications
}) {
  const navItems = [
    { key: 'browse', label: 'Browse' },
    { key: 'watchlist', label: `Watchlist (${watchlistCount})` },
    { key: 'stats', label: 'Stats' },
    { key: 'devices', label: 'Devices' },
    { key: 'rewards', label: 'Rewards' }
  ];

  return (
    <nav className="nav-suyash-24BCE2189">
      <button className="nav-logo-suyash" onClick={() => setCurrentPage('browse')}>
        <div className="nav-logo-icon">WF</div>
        <span>WatchFlix</span>
      </button>

      <div className="nav-links-24BCE2189">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-link-suyash ${currentPage === item.key ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="nav-actions-24BCE2189">
        <button className="nav-icon-btn-24BCE2189 nav-bell-btn-24BCE2189" onClick={onOpenNotifications} title="Recommendations">
          <span className="nav-bell-icon">Bell</span>
          {notificationCount > 0 && <span className="nav-badge-24BCE2189">{notificationCount}</span>}
        </button>

        <div className="nav-coins-24BCE2189" title="WatchCoins">
          <span>Coin</span>
          <strong>{watchCoins}</strong>
        </div>

        <button className="theme-toggle-24BCE2189" onClick={onToggleTheme} title="Toggle theme">
          <span>{theme === 'dark' ? 'Moon' : 'Sun'}</span>
          <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
        </button>

        <a className="nav-portfolio-link" href={PORTFOLIO_URL_SUYASH} target="_blank" rel="noopener noreferrer">
          Portfolio
        </a>

        {user && (
          <div className="nav-user-section-24BCE2189">
            <span className="nav-user-name-suyash">{user.plan === 'premium' ? 'Premium ' : ''}{user.displayName}</span>
            <button className="nav-logout-btn-24BCE2189" onClick={onLogout}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar_Suyash_24BCE2189;
