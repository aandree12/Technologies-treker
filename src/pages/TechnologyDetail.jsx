import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useTechnologyResources from '../hooks/useTechnologyResources';
import './TechnologyDetail.css';

function TechnologyDetail({ technologies, updateStatus, updateNotes }) {
  const { techId } = useParams();
  const [technology, setTechnology] = useState(null);
  const [localNotes, setLocalNotes] = useState('');
  
  // Используем кастомный хук для загрузки ресурсов
  const { 
    resources: apiResources, 
    loadingResources, 
    error: resourcesError,
    fetchTechnologyResources 
  } = useTechnologyResources();

  useEffect(() => {
    const tech = technologies.find(t => t.id === parseInt(techId));
    if (tech) {
      setTechnology(tech);
      setLocalNotes(tech.notes || '');
      
      // Загружаем ресурсы из API при монтировании
      fetchTechnologyResources(tech.title);
    }
  }, [techId, technologies, fetchTechnologyResources]);

  // Обработчик изменения статуса
  const handleStatusChange = (newStatus) => {
    if (technology) {
      updateStatus(technology.id, newStatus);
      setTechnology({ ...technology, status: newStatus });
    }
  };

  // Обработчик сохранения заметок
  const handleNotesSave = () => {
    if (technology) {
      updateNotes(technology.id, localNotes);
      
      // Показываем уведомление
      const notification = document.createElement('div');
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
      `;
      notification.innerHTML = `✅ Заметки сохранены!`;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.remove();
      }, 3000);
    }
  };

  // Функция для обновления ресурсов
  const handleRefreshResources = () => {
    if (technology) {
      fetchTechnologyResources(technology.title);
    }
  };

  // Если технология не найдена
  if (!technology) {
    return (
      <div className="page">
        <div className="technology-detail">
          <h1>Технология не найдена</h1>
          <p>Технология с ID {techId} не существует.</p>
          <Link to="/technologies" className="btn btn-primary">
            ← Назад к списку
          </Link>
        </div>
      </div>
    );
  }

  // Объединяем ресурсы из технологии и из API
  const allResources = [
    ...(technology.resources || []).map(resource => ({
      name: 'Мой ресурс',
      url: resource,
      description: 'Добавлен пользователем',
      source: 'Пользователь'
    })),
    ...apiResources
  ];

  return (
    <div className="page">
      <div className="technology-detail">
        <div className="detail-header">
          <Link to="/technologies" className="back-link">
            ← Назад к списку
          </Link>
          <h1>{technology.title}</h1>
        </div>

        <div className="detail-content">
          <div className="detail-section">
            <h3>Описание</h3>
            <p>{technology.description}</p>
          </div>

          <div className="detail-section">
            <h3>Статус изучения</h3>
            <div className="status-buttons">
              <button
                onClick={() => handleStatusChange('not-started')}
                className={`status-btn ${technology.status === 'not-started' ? 'active' : ''}`}
                aria-label="Установить статус: Не начато"
              >
                ⏳ Не начато
              </button>
              <button
                onClick={() => handleStatusChange('in-progress')}
                className={`status-btn ${technology.status === 'in-progress' ? 'active' : ''}`}
                aria-label="Установить статус: В процессе"
              >
                🔄 В процессе
              </button>
              <button
                onClick={() => handleStatusChange('completed')}
                className={`status-btn ${technology.status === 'completed' ? 'active' : ''}`}
                aria-label="Установить статус: Изучено"
              >
                ✅ Изучено
              </button>
            </div>
          </div>

          <div className="detail-section">
            <div className="resources-header">
              <h3>📚 Ресурсы для изучения</h3>
              <button 
                onClick={handleRefreshResources}
                className="btn btn-secondary btn-sm"
                disabled={loadingResources}
                aria-label="Обновить ресурсы из внешних API"
              >
                {loadingResources ? '🔄 Обновление...' : '🔄 Обновить ресурсы'}
              </button>
            </div>
            
            {resourcesError && (
              <div className="resources-error">
                ⚠️ {resourcesError}
                <p className="error-note">Показаны локальные ресурсы</p>
              </div>
            )}

            {loadingResources ? (
              <div className="resources-loading">
                <div className="spinner-small"></div>
                <span>Загрузка ресурсов из внешних API...</span>
              </div>
            ) : (
              <div className="resources-list">
                {allResources.length > 0 ? (
                  <>
                    <div className="resources-info">
                      Найдено {allResources.length} ресурсов 
                      ({technology.resources?.length || 0} моих + {apiResources.length} из API)
                    </div>
                    {allResources.map((resource, index) => (
                      <div key={index} className="resource-item">
                        <a 
                          href={resource.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="resource-link"
                          aria-label={`Открыть ресурс: ${resource.name}`}
                        >
                          <div className="resource-title">{resource.name}</div>
                          {resource.description && (
                            <div className="resource-description">{resource.description}</div>
                          )}
                          {resource.source && (
                            <div className="resource-source">Источник: {resource.source}</div>
                          )}
                        </a>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="no-resources">
                    <p>Для этой технологии нет ресурсов.</p>
                    <p>Добавьте ссылки в настройках технологии.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="detail-section">
            <h3>Мои заметки</h3>
            <textarea
              value={localNotes}
              onChange={(e) => setLocalNotes(e.target.value)}
              onBlur={handleNotesSave}
              placeholder="Записывайте сюда важные моменты, ссылки, примеры кода..."
              rows="6"
              className="notes-textarea"
              aria-label="Мои заметки по технологии"
            />
            <div className="notes-actions">
              <button onClick={handleNotesSave} className="btn btn-primary">
                Сохранить заметки
              </button>
              <span className="notes-info">
                {localNotes.length} символов • {localNotes.split(/\s+/).filter(word => word.length > 0).length} слов
                {localNotes && localNotes.length > 0 && ` • Автосохранение при потере фокуса`}
              </span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Детали технологии</h3>
            <div className="tech-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Категория:</span>
                <span className="meta-value category-badge category-{technology.category}">
                  {technology.category === 'frontend' && '⚛️ Frontend'}
                  {technology.category === 'backend' && '🔧 Backend'}
                  {technology.category === 'database' && '🗄️ Database'}
                  {technology.category === 'tools' && '🛠️ Tools'}
                  {!['frontend', 'backend', 'database', 'tools'].includes(technology.category) && technology.category}
                </span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Сложность:</span>
                <span className="meta-value difficulty-badge difficulty-{technology.difficulty}">
                  {technology.difficulty === 'beginner' && '🟢 Начальный'}
                  {technology.difficulty === 'intermediate' && '🟡 Средний'}
                  {technology.difficulty === 'advanced' && '🔴 Продвинутый'}
                </span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Статус:</span>
                <span className={`meta-value status-badge status-${technology.status}`}>
                  {technology.status === 'not-started' && '⏳ Не начато'}
                  {technology.status === 'in-progress' && '🔄 В процессе'}
                  {technology.status === 'completed' && '✅ Изучено'}
                </span>
              </div>
              
              {technology.deadline && (
                <div className="meta-item">
                  <span className="meta-label">Дедлайн:</span>
                  <span className="meta-value deadline">
                    {new Date(technology.deadline).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              )}
              
              <div className="meta-item">
                <span className="meta-label">ID:</span>
                <span className="meta-value">{technology.id}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Ресурсы:</span>
                <span className="meta-value">
                  {allResources.length} ссылок
                </span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Добавлено:</span>
                <span className="meta-value">
                  {new Date(technology.createdAt).toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
              </div>
              
              {technology.lastUpdated && (
                <div className="meta-item">
                  <span className="meta-label">Обновлено:</span>
                  <span className="meta-value">
                    {new Date(technology.lastUpdated).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="detail-section api-info">
            <h3>🌐 Информация об API</h3>
            <p>Ресурсы загружаются из следующих источников:</p>
            <ul className="api-sources-list">
              <li>
                <strong>GitHub API:</strong> Поиск репозиториев и проектов
              </li>
              <li>
                <strong>StackOverflow API:</strong> Вопросы и ответы по технологии
              </li>
              <li>
                <strong>Wikipedia API:</strong> Статьи и документация
              </li>
              <li>
                <strong>Public APIs:</strong> Каталог публичных API
              </li>
            </ul>
            <div className="api-note">
              <p>💡 <strong>Примечание:</strong> Если внешние API недоступны, будут показаны локальные ресурсы.</p>
              <p>⏱️ <strong>Обновление:</strong> Нажмите "Обновить ресурсы" для получения актуальных данных.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TechnologyDetail;