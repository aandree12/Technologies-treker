
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TechnologySearch from '../components/TechnologySearch';
import TechnologyForm from '../components/TechnologyForm';
import './AddTechnology.css';

function AddTechnology({ onAddTechnology, technologies }) {
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState([]);

  const handleSave = (formData) => {
    const newId = technologies.length > 0 
      ? Math.max(...technologies.map(t => t.id)) + 1 
      : 1;

    const newTechnology = {
      id: newId,
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      difficulty: formData.difficulty,
      deadline: formData.deadline,
      resources: formData.resources,
      status: formData.status,
      notes: formData.notes.trim(),
      createdAt: new Date().toISOString()
    };

    onAddTechnology(newTechnology);
    
    // Показываем уведомление об успешном добавлении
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
    notification.innerHTML = `✅ Технология "${formData.title}" добавлена!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
    
    navigate('/technologies');
  };

  const handleCancel = () => {
    navigate('/technologies');
  };

  const handleSearchResults = (results) => {
    setSearchResults(results);
  };

  const handleAddFromSearch = (tech) => {
    const newId = technologies.length > 0 
      ? Math.max(...technologies.map(t => t.id)) + 1 
      : 1;

    const newTechnology = {
      id: newId,
      title: tech.title,
      description: tech.description,
      category: tech.category || 'frontend',
      difficulty: tech.difficulty || 'beginner',
      deadline: '',
      resources: tech.resources || [''],
      status: 'not-started',
      notes: '',
      createdAt: new Date().toISOString()
    };

    onAddTechnology(newTechnology);
    setSearchResults(searchResults.filter(t => t.id !== tech.id));
    
    // Показываем уведомление об успешном добавлении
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
    notification.innerHTML = `✅ Технология "${tech.title}" добавлена!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  return (
    <div className="page">
      <div className="add-technology">
        <div className="page-header">
          <h1>➕ Добавить технологию</h1>
          <button onClick={() => navigate('/technologies')} className="btn btn-secondary">
            ← Назад
          </button>
        </div>

        <TechnologySearch onSearchResults={handleSearchResults} />

        {searchResults.length > 0 && (
          <div className="search-results-section">
            <h3>🎯 Найденные технологии ({searchResults.length})</h3>
            <div className="search-results">
              {searchResults.map(tech => (
                <div key={tech.id} className="search-result-card">
                  <div className="result-content">
                    <h4>{tech.title}</h4>
                    <p>{tech.description}</p>
                    <div className="result-meta">
                      <span className="result-category">{tech.category}</span>
                      {tech.difficulty && (
                        <span className="result-difficulty">Сложность: {tech.difficulty}</span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleAddFromSearch(tech)}
                    className="btn btn-success"
                  >
                    ➕ Добавить
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="form-section">
          <TechnologyForm 
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
}

export default AddTechnology;