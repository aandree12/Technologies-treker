// components/ApiConfig.jsx
import { useState } from 'react';
import './ApiConfig.css';

function ApiConfig({ onApiConfigChange }) {
  const [config, setConfig] = useState({
    githubToken: localStorage.getItem('github_token') || '',
    enableStackOverflow: true,
    enablePublicApis: true,
    enableWikipedia: true,
    maxResults: 10,
    cacheDuration: 3600 // в секундах
  });

  const handleChange = (key, value) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    
    if (key === 'githubToken' && value) {
      localStorage.setItem('github_token', value);
    }
    
    if (onApiConfigChange) {
      onApiConfigChange(newConfig);
    }
  };

  return (
    <div className="api-config">
      <h3>⚙️ Настройки API</h3>
      
      <div className="config-section">
        <h4>API Ключи и Токены</h4>
        
        <div className="config-item">
          <label htmlFor="github-token">
            GitHub Personal Access Token (опционально):
          </label>
          <input
            type="password"
            id="github-token"
            value={config.githubToken}
            onChange={(e) => handleChange('githubToken', e.target.value)}
            placeholder="ghp_..."
            className="token-input"
          />
          <p className="config-help">
            Токен увеличивает лимит запросов к GitHub API с 60 до 5000 в час.
            <a 
              href="https://github.com/settings/tokens" 
              target="_blank" 
              rel="noopener noreferrer"
              className="help-link"
            >
              Получить токен
            </a>
          </p>
        </div>
      </div>

      <div className="config-section">
        <h4>Источники данных</h4>
        
        <div className="config-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={config.enableStackOverflow}
              onChange={(e) => handleChange('enableStackOverflow', e.target.checked)}
            />
            Включить StackOverflow API
          </label>
          <p className="config-help">Поиск вопросов и ответов по технологиям</p>
        </div>

        <div className="config-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={config.enablePublicApis}
              onChange={(e) => handleChange('enablePublicApis', e.target.checked)}
            />
            Включить Public APIs
          </label>
          <p className="config-help">Каталог публичных API</p>
        </div>

        <div className="config-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={config.enableWikipedia}
              onChange={(e) => handleChange('enableWikipedia', e.target.checked)}
            />
            Включить Wikipedia API
          </label>
          <p className="config-help">Статьи из Wikipedia</p>
        </div>
      </div>

      <div className="config-section">
        <h4>Настройки поиска</h4>
        
        <div className="config-item">
          <label htmlFor="max-results">
            Максимальное количество результатов:
          </label>
          <select
            id="max-results"
            value={config.maxResults}
            onChange={(e) => handleChange('maxResults', parseInt(e.target.value))}
            className="config-select"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>

        <div className="config-item">
          <label htmlFor="cache-duration">
            Кэширование результатов (секунды):
          </label>
          <input
            type="number"
            id="cache-duration"
            value={config.cacheDuration}
            onChange={(e) => handleChange('cacheDuration', parseInt(e.target.value))}
            min="0"
            max="86400"
            className="config-input"
          />
          <p className="config-help">
            {config.cacheDuration === 0 
              ? 'Кэширование отключено' 
              : `Результаты кэшируются на ${config.cacheDuration} секунд`
            }
          </p>
        </div>
      </div>

      <div className="config-actions">
        <button 
          onClick={() => {
            localStorage.removeItem('github_token');
            setConfig({...config, githubToken: ''});
          }}
          className="btn btn-secondary"
        >
          Очистить токен
        </button>
        
        <button 
          onClick={() => {
            setConfig({
              githubToken: '',
              enableStackOverflow: true,
              enablePublicApis: true,
              enableWikipedia: true,
              maxResults: 10,
              cacheDuration: 3600
            });
            localStorage.removeItem('github_token');
          }}
          className="btn btn-secondary"
        >
          Сбросить настройки
        </button>
      </div>
    </div>
  );
}

export default ApiConfig;