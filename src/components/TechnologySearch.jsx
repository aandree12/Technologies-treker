// components/TechnologySearch.jsx - ОБНОВЛЕННАЯ ВЕРСИЯ
import { useState, useEffect, useRef } from 'react';
import useTechnologiesApi from '../hooks/useTechnologiesApi';
import './TechnologySearch.css';

function TechnologySearch({ onSearchResults }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [apiSource, setApiSource] = useState('github');
  const [localResults, setLocalResults] = useState([]);
  
  const { searchTechnologies, loading, error, apiSources } = useTechnologiesApi();
  
  const searchTimeoutRef = useRef(null);
  const abortControllerRef = useRef(null);

  const handleSearch = async (query, source) => {
    // Отменяем предыдущий запрос
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    try {
      console.log(`🔍 Searching for: "${query}" in ${source}`);
      
      const results = await searchTechnologies(query, source);
      setLocalResults(results);
      onSearchResults(results);
      
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Search error:', err);
      }
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Очищаем предыдущий таймер
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Устанавливаем новый таймер для debounce (500ms)
    searchTimeoutRef.current = setTimeout(() => {
      if (value.trim()) {
        handleSearch(value, apiSource);
      } else {
        setLocalResults([]);
        onSearchResults([]);
      }
    }, 500);
  };

  const handleSourceChange = (e) => {
    const newSource = e.target.value;
    setApiSource(newSource);
    
    // Если есть поисковый запрос, выполняем новый поиск с новым источником
    if (searchTerm.trim()) {
      handleSearch(searchTerm, newSource);
    }
  };

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="technology-search">
      <div className="search-header">
        <h3>🔍 Поиск технологий в реальных API</h3>
        <p>Ищите технологии в публичных API: GitHub, StackOverflow, Public APIs</p>
      </div>

      <div className="search-controls">
        <div className="source-selector">
          <label htmlFor="api-source">Источник данных:</label>
          <select
            id="api-source"
            value={apiSource}
            onChange={handleSourceChange}
            className="source-select"
          >
            {apiSources.map(source => (
              <option key={source.id} value={source.id}>
                {source.name}
              </option>
            ))}
          </select>
        </div>

        <div className="search-input-container">
          <input
            type="text"
            placeholder="Введите название технологии, язык или ключевое слово..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          
          {loading && (
            <div className="search-loading">
              <div className="spinner-small"></div>
              <span>Поиск в {apiSources.find(s => s.id === apiSource)?.name}...</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="search-error">
          ❌ {error}
        </div>
      )}

      {searchTerm && !loading && localResults.length === 0 && (
        <div className="search-info">
          🔍 По запросу "{searchTerm}" ничего не найдено. Попробуйте изменить запрос или источник данных.
        </div>
      )}

      {searchTerm && !loading && localResults.length > 0 && (
        <div className="search-stats">
          ✅ Найдено {localResults.length} результатов в {apiSources.find(s => s.id === apiSource)?.name}
        </div>
      )}
    </div>
  );
}

export default TechnologySearch;