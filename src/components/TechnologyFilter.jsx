import './TechnologyFilter.css';

function TechnologyFilter({ activeFilter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'Все технологии' },
    { key: 'not-started', label: 'Не начатые' },
    { key: 'in-progress', label: 'В процессе' },
    { key: 'completed', label: 'Изученные' }
  ];

  return (
    <div className="technology-filter">
      <h3>Фильтр:</h3>
      <div className="filter-buttons">
        {filters.map(filter => (
          <button
            key={filter.key}
            className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TechnologyFilter;