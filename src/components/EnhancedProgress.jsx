import './EnhancedProgress.css';
import ProgressBar from './ProgressBar';

function EnhancedProgress({ technologies, getCategoryStats }) {
  
  const getCategoryColor = (category) => {
    const colors = {
      frontend: '#667eea',
      backend: '#f093fb',
      database: '#4facfe',
      tools: '#43e97b'
    };
    return colors[category] || '#667eea';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      frontend: '⚛️',
      backend: '🔧',
      database: '🗄️',
      tools: '🛠️'
    };
    return icons[category] || '📁';
  };

  const getCategoryName = (category) => {
    const names = {
      frontend: 'Frontend',
      backend: 'Backend', 
      database: 'Database',
      tools: 'Tools'
    };
    return names[category] || category;
  };

  const getTotalHours = (status) => {
    return technologies.filter(tech => tech.status === status).length * 8;
  };

  const getTotalCompletedHours = () => {
    return getTotalHours('completed');
  };

  const getTotalRemainingHours = () => {
    return getTotalHours('not-started') + getTotalHours('in-progress');
  };

  const categoryStats = getCategoryStats ? getCategoryStats() : [];

  return (
    <div className="enhanced-progress">
      <h3>📈 Прогресс по категориям</h3>
      
      <div className="categories-grid">
        {categoryStats.map(({ name, progress, total, completed }) => (
          <div key={name} className="category-card">
            <div className="category-header">
              <span className="category-icon">{getCategoryIcon(name)}</span>
              <div className="category-title">
                <span className="category-name">{getCategoryName(name)}</span>
                <span className="category-count">{total} технологий</span>
              </div>
            </div>
            
            <div className="category-progress">
              <ProgressBar 
                progress={progress}
                height={12}
                color={getCategoryColor(name)}
                showPercentage={false}
              />
              <div className="category-stats">
                <span className="stats-text">
                  {completed}/{total} завершено ({progress}%)
                </span>
              </div>
            </div>
            
            <div className="category-details">
              <div className="detail-item">
                <span className="detail-label">Изучено:</span>
                <span className="detail-value">{completed * 8} ч</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Осталось:</span>
                <span className="detail-value">{(total - completed) * 8} ч</span>
              </div>
            </div>

            <div className="category-status">
              {progress === 100 ? (
                <span className="status-complete">🎉 Завершено!</span>
              ) : progress > 0 ? (
                <span className="status-in-progress">В процессе...</span>
              ) : (
                <span className="status-not-started">Не начато</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="time-estimates">
        <h4>⏱️ Общая оценка времени</h4>
        <div className="time-stats">
          <div className="time-stat completed">
            <span className="time-label">Всего изучено:</span>
            <span className="time-value">{getTotalCompletedHours()} часов</span>
            <span className="time-subtext">
              {technologies.filter(t => t.status === 'completed').length} технологий
            </span>
          </div>
          <div className="time-stat remaining">
            <span className="time-label">Осталось изучить:</span>
            <span className="time-value">{getTotalRemainingHours()} часов</span>
            <span className="time-subtext">
              {technologies.filter(t => t.status !== 'completed').length} технологий
            </span>
          </div>
          <div className="time-stat total">
            <span className="time-label">Общий объем:</span>
            <span className="time-value">{technologies.length * 8} часов</span>
            <span className="time-subtext">
              {technologies.length} технологий
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnhancedProgress;