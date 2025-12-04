import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation({ progress }) {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="main-navigation">
      <div className="nav-brand">
        <Link to="/">
          <h2>🚀 Трекер технологий</h2>
        </Link>
      </div>

      <ul className="nav-menu">
        <li>
          <Link
            to="/"
            className={isActive('/') && location.pathname === '/' ? 'active' : ''}
          >
            🏠 Главная
          </Link>
        </li>
        <li>
          <Link
            to="/technologies"
            className={isActive('/technologies') ? 'active' : ''}
          >
            📚 Все технологии
          </Link>
        </li>
        <li>
          <Link
            to="/statistics"
            className={isActive('/statistics') ? 'active' : ''}
          >
            📊 Статистика
          </Link>
        </li>
        <li>
          <Link
            to="/add-technology"
            className={isActive('/add-technology') ? 'active' : ''}
          >
            ➕ Добавить
          </Link>
        </li>
        <li>
          <Link
            to="/settings"
            className={isActive('/settings') ? 'active' : ''}
          >
            ⚙️ Настройки
          </Link>
        </li>
      </ul>

      <div className="nav-progress">
        <div className="progress-info">
          <span className="progress-label">Прогресс:</span>
          <span className="progress-value">{progress || 0}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress || 0}%` }}
          ></div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;