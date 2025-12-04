import './ProgressHeader.css';

function ProgressHeader({ technologies }) {
  const totalCount = technologies.length;
  const completedCount = technologies.filter(tech => tech.status === 'completed').length;
  const inProgressCount = technologies.filter(tech => tech.status === 'in-progress').length;
  const notStartedCount = technologies.filter(tech => tech.status === 'not-started').length;

  // Статистика по категориям
  const getCategoryStats = (category) => {
    const categoryTechs = technologies.filter(tech => tech.category === category);
    const completed = categoryTechs.filter(tech => tech.status === 'completed').length;
    return {
      total: categoryTechs.length,
      completed: completed,
      progress: categoryTechs.length > 0 ? Math.round((completed / categoryTechs.length) * 100) : 0
    };
  };

  const frontendStats = getCategoryStats('frontend');
  const backendStats = getCategoryStats('backend');
  const databaseStats = getCategoryStats('database');
  const toolsStats = getCategoryStats('tools');

  const overallProgress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="progress-header">
      <h2>📊 Общая статистика</h2>
      
      <div className="main-stats">
        <div className="stat-item total">
          <span className="stat-number">{totalCount}</span>
          <span className="stat-label">Всего технологий</span>
          <div className="stat-progress">
            <div className="progress-bar-mini">
              <div 
                className="progress-fill-mini" 
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
            <span className="progress-text">{overallProgress}%</span>
          </div>
        </div>
        
        <div className="stat-item completed">
          <span className="stat-number">{completedCount}</span>
          <span className="stat-label">Изучено</span>
          <div className="stat-subtext">
            {Math.round((completedCount / totalCount) * 100)}% от общего числа
          </div>
        </div>
        
        <div className="stat-item in-progress">
          <span className="stat-number">{inProgressCount}</span>
          <span className="stat-label">В процессе</span>
          <div className="stat-subtext">
            {Math.round((inProgressCount / totalCount) * 100)}% от общего числа
          </div>
        </div>
        
        <div className="stat-item not-started">
          <span className="stat-number">{notStartedCount}</span>
          <span className="stat-label">Не начато</span>
          <div className="stat-subtext">
            {Math.round((notStartedCount / totalCount) * 100)}% от общего числа
          </div>
        </div>
      </div>

      {/* Статистика по категориям */}
      <div className="category-stats-section">
        <h3>📈 Прогресс по категориям</h3>
        <div className="category-stats-grid">
          <div className="category-stat frontend">
            <div className="category-header">
              <span className="category-icon">⚛️</span>
              <span className="category-name">Frontend</span>
            </div>
            <div className="category-numbers">
              <span className="category-progress">{frontendStats.progress}%</span>
              <span className="category-count">{frontendStats.completed}/{frontendStats.total}</span>
            </div>
          </div>
          
          <div className="category-stat backend">
            <div className="category-header">
              <span className="category-icon">🔧</span>
              <span className="category-name">Backend</span>
            </div>
            <div className="category-numbers">
              <span className="category-progress">{backendStats.progress}%</span>
              <span className="category-count">{backendStats.completed}/{backendStats.total}</span>
            </div>
          </div>
          
          <div className="category-stat database">
            <div className="category-header">
              <span className="category-icon">🗄️</span>
              <span className="category-name">Database</span>
            </div>
            <div className="category-numbers">
              <span className="category-progress">{databaseStats.progress}%</span>
              <span className="category-count">{databaseStats.completed}/{databaseStats.total}</span>
            </div>
          </div>
          
          <div className="category-stat tools">
            <div className="category-header">
              <span className="category-icon">🛠️</span>
              <span className="category-name">Tools</span>
            </div>
            <div className="category-numbers">
              <span className="category-progress">{toolsStats.progress}%</span>
              <span className="category-count">{toolsStats.completed}/{toolsStats.total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressHeader;