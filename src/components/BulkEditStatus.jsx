
import { useState, useEffect } from 'react';
import './BulkEditStatus.css';

function BulkEditStatus({ technologies, onStatusUpdate }) {
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [newStatus, setNewStatus] = useState('completed');
  const [selectAll, setSelectAll] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  // Инициализация выбранных технологий
  useEffect(() => {
    setSelectedTechs([]);
    setSelectAll(false);
  }, [technologies]);

  // Фильтрация технологий по категории
  const filteredTechnologies = filterCategory === 'all' 
    ? technologies 
    : technologies.filter(tech => tech.category === filterCategory);

  // Обработчик выбора/снятия выбора всех технологий
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedTechs([]);
      setSelectAll(false);
    } else {
      setSelectedTechs(filteredTechnologies.map(tech => tech.id));
      setSelectAll(true);
    }
  };

  // Обработчик выбора отдельной технологии
  const handleSelectTech = (techId) => {
    if (selectedTechs.includes(techId)) {
      setSelectedTechs(selectedTechs.filter(id => id !== techId));
      if (selectAll) setSelectAll(false);
    } else {
      setSelectedTechs([...selectedTechs, techId]);
      // Если выбраны все видимые технологии, устанавливаем selectAll
      if (selectedTechs.length + 1 === filteredTechnologies.length) {
        setSelectAll(true);
      }
    }
  };

  // Применение нового статуса к выбранным технологиям
  const handleApplyStatus = async () => {
    if (selectedTechs.length === 0) {
      alert('Выберите хотя бы одну технологию');
      return;
    }

    setIsUpdating(true);

    try {
      // Применяем новый статус ко всем выбранным технологиям
      selectedTechs.forEach(techId => {
        onStatusUpdate(techId, newStatus);
      });

      setUpdateSuccess(true);
      
      // Сброс выбора
      setSelectedTechs([]);
      setSelectAll(false);

      // Скрыть сообщение об успехе через 3 секунды
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('Ошибка при массовом обновлении:', error);
      alert('Произошла ошибка при обновлении статусов');
    } finally {
      setIsUpdating(false);
    }
  };

  // Сброс выбора
  const handleResetSelection = () => {
    setSelectedTechs([]);
    setSelectAll(false);
  };

  // Область для объявлений скринридера
  const srOnlyMessages = (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {isUpdating && `Обновление статусов для ${selectedTechs.length} технологий...`}
      {updateSuccess && `Успешно обновлено ${selectedTechs.length} технологий`}
    </div>
  );

  return (
    <div className="bulk-edit-container">
      <h2>📋 Массовое редактирование статусов</h2>
      <p className="bulk-edit-description">
        Выберите технологии и примените новый статус ко всем выбранным сразу
      </p>

      {srOnlyMessages}

      {updateSuccess && (
        <div className="success-message" role="status">
          ✅ Успешно обновлено {selectedTechs.length} технологий!
        </div>
      )}

      {/* Управление */}
      <div className="bulk-controls">
        <div className="control-group">
          <label htmlFor="category-filter">Фильтр по категории:</label>
          <select
            id="category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            aria-label="Фильтр по категории"
          >
            <option value="all">Все категории</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="database">База данных</option>
            <option value="tools">Инструменты</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="new-status">Новый статус:</label>
          <select
            id="new-status"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            aria-label="Выберите новый статус"
          >
            <option value="not-started">Не начато</option>
            <option value="in-progress">В процессе</option>
            <option value="completed">Изучено</option>
          </select>
        </div>

        <div className="control-group">
          <button
            type="button"
            onClick={handleSelectAll}
            className="btn-select-all"
            aria-label={selectAll ? 'Снять выделение со всех' : 'Выбрать все технологии'}
          >
            {selectAll ? '❌ Снять выделение' : '✅ Выбрать все'}
          </button>
        </div>
      </div>

      {/* Информация о выборе */}
      <div className="selection-info" role="status">
        <p>
          Выбрано: <strong>{selectedTechs.length}</strong> из <strong>{filteredTechnologies.length}</strong> технологий
          {filterCategory !== 'all' && ` (фильтр: ${filterCategory})`}
        </p>
        {selectedTechs.length > 0 && (
          <p>
            Новый статус: <strong>
              {newStatus === 'not-started' ? 'Не начато' : 
               newStatus === 'in-progress' ? 'В процессе' : 'Изучено'}
            </strong>
          </p>
        )}
      </div>

      {/* Список технологий */}
      <div className="tech-list-container">
        <div className="tech-list-header">
          <span className="header-checkbox">Выбор</span>
          <span className="header-title">Название</span>
          <span className="header-category">Категория</span>
          <span className="header-status">Текущий статус</span>
        </div>

        <div className="tech-list">
          {filteredTechnologies.length === 0 ? (
            <div className="no-techs-message">
              Нет технологий в выбранной категории
            </div>
          ) : (
            filteredTechnologies.map(tech => {
              const isSelected = selectedTechs.includes(tech.id);
              
              return (
                <div 
                  key={tech.id} 
                  className={`tech-item ${isSelected ? 'selected' : ''}`}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onClick={() => handleSelectTech(tech.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectTech(tech.id);
                    }
                  }}
                >
                  <div className="tech-checkbox">
                    <input
                      type="checkbox"
                      id={`tech-${tech.id}`}
                      checked={isSelected}
                      onChange={() => handleSelectTech(tech.id)}
                      aria-label={`Выбрать технологию ${tech.title}`}
                    />
                  </div>
                  <div className="tech-title">
                    <label htmlFor={`tech-${tech.id}`}>
                      {tech.title}
                    </label>
                  </div>
                  <div className="tech-category">
                    {tech.category === 'frontend' && '⚛️ Frontend'}
                    {tech.category === 'backend' && '🔧 Backend'}
                    {tech.category === 'database' && '🗄️ База данных'}
                    {tech.category === 'tools' && '🛠️ Инструменты'}
                  </div>
                  <div className="tech-status">
                    <span className={`status-badge status-${tech.status}`}>
                      {tech.status === 'not-started' && '⏳ Не начато'}
                      {tech.status === 'in-progress' && '🔄 В процессе'}
                      {tech.status === 'completed' && '✅ Изучено'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Кнопки действий */}
      <div className="bulk-actions">
        <button
          type="button"
          onClick={handleApplyStatus}
          disabled={selectedTechs.length === 0 || isUpdating}
          className="btn-apply"
          aria-busy={isUpdating}
        >
          {isUpdating ? '🔄 Применение...' : `✅ Применить статус к ${selectedTechs.length} технологиям`}
        </button>
        
        <button
          type="button"
          onClick={handleResetSelection}
          disabled={selectedTechs.length === 0}
          className="btn-reset"
        >
          🔄 Сбросить выбор
        </button>
      </div>

      {/* Подсказки по доступности */}
      <div className="accessibility-hints">
        <h3>💡 Подсказки:</h3>
        <ul>
          <li>Используйте пробел или Enter для выбора технологии</li>
          <li>Стрелки вверх/вниз для навигации (в комбинации с Tab)</li>
          <li>Используйте Shift+клик для выбора диапазона</li>
        </ul>
      </div>
    </div>
  );
}

export default BulkEditStatus;