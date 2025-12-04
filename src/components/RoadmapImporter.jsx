// components/RoadmapImporter.jsx - ОБНОВЛЕННАЯ ВЕРСИЯ
import { useState } from 'react';
import useTechnologiesApi from '../hooks/useTechnologiesApi';
import './RoadmapImporter.css';

function RoadmapImporter({ onAddTechnology }) {
  const { fetchTechnologies, loading, error, apiSources } = useTechnologiesApi();
  const [selectedSource, setSelectedSource] = useState('github');
  const [importQuery, setImportQuery] = useState('react javascript');
  const [importedCount, setImportedCount] = useState(0);

  const handleImport = async () => {
    if (!importQuery.trim()) {
      alert('Пожалуйста, введите запрос для импорта');
      return;
    }

    try {
      const technologies = await fetchTechnologies(selectedSource, importQuery);
      
      if (technologies.length === 0) {
        alert('По вашему запросу ничего не найдено');
        return;
      }

      let count = 0;
      
      // Добавляем каждую технологию в основной список
      for (const tech of technologies) {
        const technologyToAdd = {
          ...tech,
          status: 'not-started',
          notes: '',
          createdAt: new Date().toISOString()
        };
        
        onAddTechnology(technologyToAdd);
        count++;
        
        // Небольшая задержка для визуальной обратной связи
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      setImportedCount(count);
      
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
      notification.innerHTML = `✅ Импортировано ${count} технологий из ${apiSources.find(s => s.id === selectedSource)?.name}!`;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.remove();
      }, 3000);
      
    } catch (err) {
      console.error('Ошибка импорта:', err);
      alert(`Ошибка импорта: ${err.message}`);
    }
  };

  return (
    <div className="roadmap-importer">
      <div className="importer-header">
        <h3>🌐 Импорт из реальных API</h3>
        <p>Загружайте актуальные технологии из публичных API источников</p>
      </div>

      <div className="importer-controls">
        <div className="control-group">
          <label htmlFor="import-source">Источник API:</label>
          <select
            id="import-source"
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="source-select"
          >
            {apiSources.map(source => (
              <option key={source.id} value={source.id}>
                {source.name}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="import-query">Поисковый запрос:</label>
          <input
            type="text"
            id="import-query"
            value={importQuery}
            onChange={(e) => setImportQuery(e.target.value)}
            placeholder="Например: react javascript, python, docker..."
            className="import-input"
          />
        </div>

        <div className="control-group">
          <button 
            onClick={handleImport} 
            disabled={loading || !importQuery.trim()}
            className={`btn btn-primary ${loading ? 'loading' : ''}`}
          >
            {loading ? (
              <>
                <div className="spinner-small"></div>
                Импорт...
              </>
            ) : (
              '📥 Импортировать технологии'
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <strong>Ошибка:</strong> {error}
        </div>
      )}

      {importedCount > 0 && (
        <div className="success-message">
          ✅ Успешно импортировано {importedCount} технологий из {apiSources.find(s => s.id === selectedSource)?.name}
        </div>
      )}

      <div className="importer-info">
        <h4>📚 Доступные API источники:</h4>
        <ul>
          {apiSources.map(source => (
            <li key={source.id}>
              <strong>{source.name}:</strong> {getSourceDescription(source.id)}
            </li>
          ))}
        </ul>
        <p className="info-note">
          💡 <strong>Подсказка:</strong> Используйте ключевые слова на английском для лучших результатов
        </p>
      </div>
    </div>
  );
}

// Вспомогательная функция для описания источников
function getSourceDescription(sourceId) {
  const descriptions = {
    github: 'Поиск репозиториев по технологиям, языкам программирования',
    stackexchange: 'Вопросы и ответы по технологиям из StackOverflow',
    publicapi: 'Каталог публичных API для различных сервисов'
  };
  return descriptions[sourceId] || 'API источник данных';
}

export default RoadmapImporter;