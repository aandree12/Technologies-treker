import './TechnologyCard.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function TechnologyCard({ technology, onStatusChange, onNotesChange }) {
  const { id, title, description, status, notes } = technology;
  const [isNotesVisible, setIsNotesVisible] = useState(false);

  const handleClick = () => {
    const statusOrder = ['not-started', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    const nextStatus = statusOrder[nextIndex];
    
    onStatusChange(id, nextStatus);
  };

  const handleNotesChange = (e) => {
    onNotesChange(id, e.target.value);
  };

  const toggleNotesVisibility = (e) => {
    e.stopPropagation();
    setIsNotesVisible(!isNotesVisible);
  };

  const getStatusText = () => {
    switch (status) {
      case 'not-started': return '⏳ Не начато';
      case 'in-progress': return '🔄 В процессе';
      case 'completed': return '✅ Изучено';
      default: return status;
    }
  };

  return (
    <div 
      className={`technology-card status-${status}`}
      onClick={handleClick}
    >
      <div className="card-header">
        <h3>{title}</h3>
        <div className="card-actions">
          <button 
            onClick={toggleNotesVisibility}
            className="notes-toggle-btn"
            title={isNotesVisible ? "Скрыть заметки" : "Показать заметки"}
          >
            {isNotesVisible ? '📝' : '📄'}
          </button>
          <Link 
            to={`/technology/${id}`} 
            className="detail-link"
            onClick={(e) => e.stopPropagation()}
          >
            🔍
          </Link>
        </div>
      </div>
      
      <p>{description}</p>
      
      <div className="status">
        {getStatusText()}
      </div>

      {isNotesVisible && (
        <div className="notes-section" onClick={(e) => e.stopPropagation()}>
          <h4>Мои заметки:</h4>
          <textarea
            value={notes}
            onChange={handleNotesChange}
            placeholder="Записывайте сюда важные моменты, ссылки, примеры кода..."
            rows="3"
            className="notes-textarea"
          />
          <div className="notes-info">
            {notes.length > 0 
              ? `Сохранено (${notes.length} символов)` 
              : 'Добавьте заметку...'
            }
          </div>
        </div>
      )}
    </div>
  );
}

export default TechnologyCard;