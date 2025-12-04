import { Link, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import TechnologyCard from '../components/TechnologyCard';
import ProgressHeader from '../components/ProgressHeader';
import TechnologyFilter from '../components/TechnologyFilter';
import './TechnologyList.css';

function TechnologyList({ technologies, updateStatus, updateNotes }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const filterFromUrl = searchParams.get('filter');
    const searchFromUrl = searchParams.get('search');
    
    if (filterFromUrl) {
      setActiveFilter(filterFromUrl);
    }
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    const newParams = new URLSearchParams(searchParams);
    if (filter === 'all') {
      newParams.delete('filter');
    } else {
      newParams.set('filter', filter);
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    const newParams = new URLSearchParams(searchParams);
    if (query === '') {
      newParams.delete('search');
    } else {
      newParams.set('search', query);
    }
    setSearchParams(newParams);
  };

  const filteredTechnologies = technologies.filter(tech => {
    const statusMatch = activeFilter === 'all' || tech.status === activeFilter;
    const searchMatch = searchQuery === '' || 
      tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tech.notes && tech.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return statusMatch && searchMatch;
  });

  return (
    <div className="technology-list-page">
      <div className="page-header">
        <h1>📚 Все технологии</h1>
        <Link to="/add-technology" className="btn btn-primary">
          ➕ Добавить технологию
        </Link>
      </div>

      <ProgressHeader technologies={technologies} />

      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Поиск по названию, описанию или заметкам..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input"
          />
          <span className="search-results">
            Найдено: {filteredTechnologies.length} из {technologies.length}
          </span>
        </div>

        <TechnologyFilter 
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />
      </div>

      <div className="technologies-grid">
        {filteredTechnologies.map(tech => (
          <TechnologyCard
            key={tech.id}
            technology={tech}
            onStatusChange={updateStatus}
            onNotesChange={updateNotes}
          />
        ))}
      </div>

      {filteredTechnologies.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>Технологий не найдено</h3>
          <p>Попробуйте изменить параметры поиска или фильтра</p>
          <button 
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className="btn btn-primary"
          >
            Показать все технологии
          </button>
        </div>
      )}
    </div>
  );
}

export default TechnologyList;