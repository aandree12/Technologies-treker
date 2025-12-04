import { Link } from 'react-router-dom';
import './Home.css';

function Home({ technologies, unlockedAchievements }) {
  const completedCount = technologies.filter(tech => tech.status === 'completed').length;
  const totalCount = technologies.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>🚀 Трекер изучения технологий</h1>
        <p>Отслеживайте ваш прогресс в изучении Fullstack разработки</p>
        
        <div className="main-progress">
          <div className="progress-info">
            <span>Общий прогресс: {progress}%</span>
            <span>{completedCount}/{totalCount} технологий</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {unlockedAchievements.length > 0 && (
          <div className="achievements-badge">
            🏆 Достижения: {unlockedAchievements.length}/12
          </div>
        )}

        <div className="hero-actions">
          <Link to="/technologies" className="btn btn-primary">
            📚 Начать изучение
          </Link>
          <Link to="/statistics" className="btn btn-secondary">
            📊 Посмотреть статистику
          </Link>
        </div>
      </div>

      <div className="features-section">
        <h2>🌟 Возможности трекера</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Отслеживание прогресса</h3>
            <p>Отмечайте статус изучения каждой технологии</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💾</div>
            <h3>Автосохранение</h3>
            <p>Все данные сохраняются локально в браузере</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Детальная статистика</h3>
            <p>Анализируйте прогресс по категориям и технологиям</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Система достижений</h3>
            <p>Получайте награды за ваши успехи в обучении</p>
          </div>
        </div>
      </div>

      <div className="quick-stats-section">
        <h2>⚡ Быстрый старт</h2>
        <div className="quick-links">
          <Link to="/technologies?filter=not-started" className="quick-link">
            <span className="link-icon">⏳</span>
            <span className="link-text">Не начатые технологии</span>
          </Link>
          <Link to="/technologies?filter=in-progress" className="quick-link">
            <span className="link-icon">🔄</span>
            <span className="link-text">Технологии в процессе</span>
          </Link>
          <Link to="/add-technology" className="quick-link">
            <span className="link-icon">➕</span>
            <span className="link-text">Добавить свою технологию</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;