import { Link } from 'react-router-dom';
import EnhancedProgress from '../components/EnhancedProgress';
import ProgressHeader from '../components/ProgressHeader';
import './Statistics.css';

function Statistics({ technologies, getCategoryStats, unlockedAchievements, progress }) {
  const getTotalHours = (status) => {
    return technologies.filter(tech => tech.status === status).length * 8;
  };

  const getTotalCompletedHours = () => {
    return getTotalHours('completed');
  };

  const getTotalRemainingHours = () => {
    return getTotalHours('not-started') + getTotalHours('in-progress');
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📊 Статистика</h1>
        <Link to="/technologies" className="btn btn-primary">
          ← Назад к технологиям
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stats-card main-stats">
          <h2>📈 Основная статистика</h2>
          <ProgressHeader technologies={technologies} />
        </div>

        <div className="stats-card category-stats">
          <h2>🏷️ Прогресс по категориям</h2>
          <EnhancedProgress 
            technologies={technologies}
            getCategoryStats={getCategoryStats}
          />
        </div>

        <div className="stats-card time-stats">
          <h2>⏱️ Затраты времени</h2>
          <div className="time-cards">
            <div className="time-card completed">
              <div className="time-icon">✅</div>
              <div className="time-info">
                <div className="time-value">{getTotalCompletedHours()} ч</div>
                <div className="time-label">Изучено</div>
                <div className="time-subtext">
                  {technologies.filter(t => t.status === 'completed').length} технологий
                </div>
              </div>
            </div>
            <div className="time-card remaining">
              <div className="time-icon">🔄</div>
              <div className="time-info">
                <div className="time-value">{getTotalRemainingHours()} ч</div>
                <div className="time-label">Осталось</div>
                <div className="time-subtext">
                  {technologies.filter(t => t.status !== 'completed').length} технологий
                </div>
              </div>
            </div>
            <div className="time-card total">
              <div className="time-icon">📚</div>
              <div className="time-info">
                <div className="time-value">{technologies.length * 8} ч</div>
                <div className="time-label">Всего</div>
                <div className="time-subtext">
                  {technologies.length} технологий
                </div>
              </div>
            </div>
          </div>
        </div>

        {unlockedAchievements.length > 0 && (
          <div className="stats-card achievements-stats">
            <h2>🏆 Достижения</h2>
            <div className="achievements-list">
              {unlockedAchievements.map(achievement => (
                <div key={achievement.id} className="achievement-item">
                  <div className="achievement-icon">{achievement.icon}</div>
                  <div className="achievement-details">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                    <span className="achievement-date">
                      Получено: {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Statistics;