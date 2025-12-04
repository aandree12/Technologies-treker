import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuickActions from '../components/QuickActions';
import RoadmapImporter from '../components/RoadmapImporter';
import BulkEditStatus from '../components/BulkEditStatus';
import './Settings.css';

function Settings({ 
  technologies, 
  onMarkAllCompleted, 
  onResetAll, 
  onImport, 
  onClearAllData,
  onAddTechnology,
  updateStatus,
  exportRoadmap,
  importRoadmap,
  getCurrentRoadmapInfo,
  showNotification
}) {
  const navigate = useNavigate();
  const [importFile, setImportFile] = useState(null);
  const [roadmapTitle, setRoadmapTitle] = useState('');
  const [roadmapDescription, setRoadmapDescription] = useState('');

  // Получаем информацию о текущей дорожной карте
  const currentRoadmap = getCurrentRoadmapInfo();

  // ПРОСТАЯ И ЭФФЕКТИВНАЯ ФУНКЦИЯ ДЛЯ МАССОВОГО ОБНОВЛЕНИЯ
  const handleMassUpdate = (newStatus) => {
    console.log(`🔄 Запуск массового обновления на статус: ${newStatus}`);
    
    if (!technologies || technologies.length === 0) {
      showNotification('❌ В системе нет технологий для обновления', 'error');
      return;
    }
    
    if (newStatus === 'completed') {
      if (onMarkAllCompleted && typeof onMarkAllCompleted === 'function') {
        onMarkAllCompleted();
        showNotification('✅ Все технологии отмечены как изученные!', 'success');
      }
    } else if (newStatus === 'not-started') {
      if (onResetAll && typeof onResetAll === 'function') {
        onResetAll();
        showNotification('🔄 Все статусы сброшены!', 'warning');
      }
    }
  };

  // Импорт дорожной карты
  const handleRoadmapImport = () => {
    if (!importFile) {
      showNotification('Пожалуйста, выберите файл для импорта', 'warning');
      return;
    }

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        try {
          const result = importRoadmap(importedData);
          showNotification(`✅ Импортировано ${result.count} технологий из "${result.title}"`, 'success');
          setImportFile(null);
          document.getElementById('import-file').value = '';
          
          // Заполняем поля для экспорта
          if (result.format === 'roadmap') {
            setRoadmapTitle(result.title);
          }
        } catch (importError) {
          showNotification(`❌ Ошибка импорта: ${importError.message}`, 'error');
        }
      } catch (parseError) {
        showNotification('❌ Файл не является валидным JSON', 'error');
      }
    };
    
    reader.onerror = () => {
      showNotification('❌ Ошибка чтения файла', 'error');
    };
    
    reader.readAsText(importFile);
  };

  // Экспорт дорожной карты с кастомным названием
  const handleRoadmapExport = () => {
    const title = roadmapTitle || (currentRoadmap?.title || 'Моя дорожная карта технологий');
    const description = roadmapDescription || (currentRoadmap?.description || '');
    
    try {
      exportRoadmap(title, description);
    } catch (error) {
      showNotification(`❌ Ошибка экспорта: ${error.message}`, 'error');
    }
  };

  // Экспорт в старом формате
  const handleExportLegacy = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: '1.1',
      technologies: technologies
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tech-tracker-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('✅ Данные успешно экспортированы', 'success');
  };

  // Скачать шаблон дорожной карты
  const downloadTemplate = () => {
    const template = {
      roadmapTitle: "Fullstack Developer Roadmap 2024",
      roadmapDescription: "Комплексная дорожная карта для освоения Fullstack разработки",
      version: "1.0",
      author: "Tech Tracker",
      createdAt: new Date().toISOString(),
      totalItems: 5,
      items: [
        {
          id: 1,
          title: "React Basics",
          description: "Основы React и JSX синтаксиса",
          category: "frontend",
          status: "not-started",
          notes: "",
          difficulty: "beginner",
          deadline: "",
          resources: ["https://react.dev"],
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: "Node.js Fundamentals",
          description: "Основы серверного JavaScript",
          category: "backend",
          status: "not-started",
          notes: "",
          difficulty: "beginner",
          deadline: "",
          resources: ["https://nodejs.org"],
          createdAt: new Date().toISOString()
        }
      ]
    };
    
    const dataStr = JSON.stringify(template, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roadmap-template.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('📄 Шаблон дорожной карты скачан', 'info');
  };

  // Сброс текущей дорожной карты
  const handleResetRoadmap = () => {
    if (window.confirm('Сбросить текущую дорожную карту и восстановить начальные данные?')) {
      localStorage.removeItem('currentRoadmap');
      localStorage.removeItem('technologies');
      window.location.reload();
    }
  };

  return (
    <div className="page">
      <div className="settings-page">
        <div className="page-header">
          <h1>⚙️ Настройки</h1>
          <button onClick={() => navigate('/technologies')} className="btn btn-secondary">
            ← Назад
          </button>
        </div>

        {/* Информация о текущей дорожной карте */}
        {currentRoadmap && (
          <div className="roadmap-info-card">
            <h3>🗺️ Текущая дорожная карта</h3>
            <div className="roadmap-details">
              <p><strong>Название:</strong> {currentRoadmap.title}</p>
              <p><strong>Описание:</strong> {currentRoadmap.description}</p>
              <p><strong>Импортировано:</strong> {new Date(currentRoadmap.importedAt).toLocaleDateString()}</p>
              <p><strong>Элементов:</strong> {currentRoadmap.itemCount || technologies.length}</p>
            </div>
            <button onClick={handleResetRoadmap} className="btn btn-warning">
              🔄 Сбросить дорожную карту
            </button>
          </div>
        )}

        <div className="settings-sections">
          {/* Секция массового редактирования */}
          <div className="settings-section">
            <h2>📋 Массовое редактирование статусов</h2>
            <BulkEditStatus 
              technologies={technologies}
              onStatusUpdate={updateStatus}
            />
          </div>

          {/* Простая секция для быстрых действий */}
          <div className="settings-section">
            <h2>⚡ Быстрые действия</h2>
            <div className="action-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                onClick={() => handleMassUpdate('completed')}
                className="btn btn-success"
              >
                ✅ Отметить все технологии как изученные ({technologies.length} шт.)
              </button>
              
              <button 
                onClick={() => handleMassUpdate('not-started')}
                className="btn btn-warning"
              >
                🔄 Сбросить все статусы на "не начато" ({technologies.length} шт.)
              </button>
              
              <button 
                onClick={() => {
                  if (window.confirm('Восстановить начальные данные? Все текущие изменения будут потеряны.')) {
                    localStorage.removeItem('technologies');
                    localStorage.removeItem('currentRoadmap');
                    window.location.reload();
                  }
                }}
                className="btn btn-info"
              >
                🔄 Восстановить начальные данные (32 технологии)
              </button>
            </div>
          </div>

          {/* Управление дорожными картами */}
          <div className="settings-section">
            <h2>🗺️ Управление дорожными картами</h2>
            <div className="roadmap-management">
              
              {/* Экспорт дорожной карты */}
              <div className="data-action">
                <h3>📤 Экспорт дорожной карты (новый формат)</h3>
                <p>Экспорт в формате дорожной карты с названием и описанием</p>
                
                <div className="export-form">
                  <div className="form-group">
                    <label htmlFor="roadmapTitle">Название дорожной карты:</label>
                    <input
                      type="text"
                      id="roadmapTitle"
                      className="form-control"
                      value={roadmapTitle}
                      onChange={(e) => setRoadmapTitle(e.target.value)}
                      placeholder={currentRoadmap?.title || "Моя дорожная карта"}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="roadmapDescription">Описание дорожной карты:</label>
                    <textarea
                      id="roadmapDescription"
                      className="form-control"
                      value={roadmapDescription}
                      onChange={(e) => setRoadmapDescription(e.target.value)}
                      placeholder={currentRoadmap?.description || "Описание дорожной карты"}
                      rows="3"
                    />
                  </div>
                  
                  <button onClick={handleRoadmapExport} className="btn btn-primary">
                    📤 Экспортировать дорожную карту
                  </button>
                </div>
              </div>

              {/* Импорт дорожной карты */}
              <div className="data-action">
                <h3>📥 Импорт дорожной карты</h3>
                <p>Загрузите файл дорожной карты в формате JSON</p>
                <div className="import-controls">
                  <input
                    type="file"
                    id="import-file"
                    accept=".json"
                    onChange={(e) => setImportFile(e.target.files[0])}
                    className="file-input"
                  />
                  <button 
                    onClick={handleRoadmapImport} 
                    className="btn btn-secondary" 
                    disabled={!importFile}
                  >
                    📥 Импортировать дорожную карту
                  </button>
                </div>
                <p className="file-info">
                  {importFile ? `Выбран файл: ${importFile.name}` : 'Файл не выбран'}
                </p>
                
                <button onClick={downloadTemplate} className="btn btn-info">
                  📄 Скачать шаблон дорожной карты
                </button>
              </div>

              {/* Экспорт в старом формате */}
              <div className="data-action">
                <h3>📁 Экспорт данных (старый формат)</h3>
                <p>Экспорт только списка технологий для обратной совместимости</p>
                <button onClick={handleExportLegacy} className="btn btn-secondary">
                  📁 Экспортировать данные
                </button>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h2>🚀 Быстрые действия (компонент)</h2>
            <QuickActions 
              onMarkAllCompleted={() => handleMassUpdate('completed')}
              onResetAll={() => handleMassUpdate('not-started')}
              onImport={onImport}
              technologies={technologies}
            />
          </div>

          <div className="settings-section">
            <h2>🌐 Импорт из API</h2>
            <RoadmapImporter onAddTechnology={onAddTechnology} />
          </div>

          {/* Опасная зона */}
          <div className="settings-section">
            <h2>⛔ Опасная зона</h2>
            <div className="danger-zone">
              <div className="warning-message">
                <p>⚠️ Эти действия нельзя отменить!</p>
              </div>
              
              <div className="danger-actions">
                <div className="danger-action">
                  <h3>Очистить все данные</h3>
                  <p>Полностью очистить все данные приложения, включая прогресс и заметки</p>
                  <button onClick={onClearAllData} className="btn btn-danger">
                    🗑️ Очистить все данные
                  </button>
                </div>
                
                <div className="danger-action">
                  <h3>Сбросить достижения</h3>
                  <p>Удалить все полученные достижения</p>
                  <button 
                    onClick={() => {
                      if (window.confirm('Удалить все достижения?')) {
                        localStorage.removeItem('achievements');
                        window.location.reload();
                      }
                    }} 
                    className="btn btn-danger"
                  >
                    🏆 Сбросить достижения
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h2>📊 Информация о приложении</h2>
            <div className="app-info">
              <div className="info-item">
                <span className="info-label">Версия:</span>
                <span className="info-value">1.4.0</span>
              </div>
              <div className="info-item">
                <span className="info-label">Всего технологий:</span>
                <span className="info-value">{technologies.length}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Изучено:</span>
                <span className="info-value">
                  {technologies.filter(t => t.status === 'completed').length}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">В процессе:</span>
                <span className="info-value">
                  {technologies.filter(t => t.status === 'in-progress').length}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Прогресс:</span>
                <span className="info-value">
                  {Math.round((technologies.filter(t => t.status === 'completed').length / technologies.length) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;