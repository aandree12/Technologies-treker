import { useState, useRef } from 'react';
import Modal from './Modal';
import './QuickActions.css';

function QuickActions({ onMarkAllCompleted, onResetAll, technologies, onImport }) {
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importResult, setImportResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: '1.0',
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
    
    setShowExportModal(true);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        if (importedData && Array.isArray(importedData.technologies)) {
          const success = onImport(importedData);
          if (success) {
            setImportResult({ success: true, message: 'Данные успешно импортированы!' });
          } else {
            setImportResult({ success: false, message: 'Ошибка при импорте данных' });
          }
        } else {
          setImportResult({ success: false, message: 'Неверный формат файла' });
        }
        
        setShowImportModal(true);
      } catch (error) {
        setImportResult({ success: false, message: 'Ошибка при чтении файла' });
        setShowImportModal(true);
      }
    };
    reader.readAsText(file);
    
    event.target.value = '';
  };

  // ПРОСТЫЕ И ПРАВИЛЬНЫЕ ОБРАБОТЧИКИ
  const handleMarkAllCompleted = () => {
    console.log('🔄 QuickActions: Запуск массового обновления');
    if (onMarkAllCompleted && typeof onMarkAllCompleted === 'function') {
      onMarkAllCompleted();
      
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
      notification.innerHTML = '✅ Все технологии отмечены как изученные!';
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.remove();
      }, 3000);
    } else {
      console.error('❌ onMarkAllCompleted не является функцией');
    }
  };

  const handleResetAll = () => {
    console.log('🔄 QuickActions: Запуск массового сброса');
    if (onResetAll && typeof onResetAll === 'function') {
      onResetAll();
      
      // Показываем уведомление
      const notification = document.createElement('div');
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff9800;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
      `;
      notification.innerHTML = '🔄 Все статусы сброшены!';
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.remove();
      }, 3000);
    } else {
      console.error('❌ onResetAll не является функцией');
    }
  };

  const getCompletionStats = () => {
    const total = technologies.length;
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    return { total, completed };
  };

  const stats = getCompletionStats();

  return (
    <div className="quick-actions">
      <h3>⚡ Быстрые действия</h3>
      
      <div className="completion-stats">
        <span>Прогресс: {stats.completed}/{stats.total} ({Math.round((stats.completed/stats.total)*100)}%)</span>
      </div>
      
      <div className="action-buttons">
        <button onClick={handleMarkAllCompleted} className="action-btn completed">
          ✅ Отметить все как выполненные
        </button>
        <button onClick={handleResetAll} className="action-btn reset">
          🔄 Сбросить все статусы
        </button>
        <button onClick={handleExport} className="action-btn export">
          📤 Экспорт данных
        </button>
        <button onClick={handleImportClick} className="action-btn import">
          📥 Импорт данных
        </button>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileImport}
        accept=".json"
        style={{ display: 'none' }}
      />

      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Экспорт данных"
      >
        <div className="export-modal-content">
          <p>✅ Данные успешно экспортированы!</p>
          <p>Файл с вашими технологиями был скачан автоматически.</p>
          <button 
            onClick={() => setShowExportModal(false)}
            className="action-btn close-btn"
          >
            Закрыть
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        title="Импорт данных"
      >
        <div className="import-modal-content">
          {importResult?.success ? (
            <>
              <p>✅ {importResult.message}</p>
              <p>Загружено {technologies.length} технологий</p>
            </>
          ) : (
            <>
              <p>❌ {importResult?.message}</p>
              <p>Убедитесь, что файл имеет правильный формат.</p>
            </>
          )}
          <button 
            onClick={() => setShowImportModal(false)}
            className="action-btn close-btn"
          >
            Закрыть
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default QuickActions;