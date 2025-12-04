// hooks/useTechnologiesApi.js - ОБНОВЛЕННАЯ ВЕРСИЯ
import { useState, useCallback } from 'react';

function useTechnologiesApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiSources] = useState([
    {
      id: 'github',
      name: 'GitHub Repositories',
      endpoint: 'https://api.github.com/search/repositories',
      transform: (data) => data.items.map(item => ({
        id: item.id,
        title: item.name,
        description: item.description || 'No description available',
        category: getCategoryFromTopics(item.topics),
        difficulty: 'intermediate',
        resources: [item.html_url],
        stars: item.stargazers_count,
        language: item.language,
        createdAt: item.created_at
      }))
    },
    {
      id: 'stackexchange',
      name: 'StackExchange',
      endpoint: 'https://api.stackexchange.com/2.3/search',
      transform: (data) => data.items.map(item => ({
        id: item.question_id,
        title: item.title,
        description: `Questions: ${item.answer_count}, Views: ${item.view_count}`,
        category: 'knowledge',
        difficulty: 'advanced',
        resources: [item.link],
        tags: item.tags,
        score: item.score
      }))
    },
    {
      id: 'publicapi',
      name: 'Public APIs',
      endpoint: 'https://api.publicapis.org/entries',
      transform: (data) => data.entries.map(entry => ({
        id: entry.API.toLowerCase().replace(/ /g, '-'),
        title: entry.API,
        description: entry.Description,
        category: entry.Category.toLowerCase(),
        difficulty: 'beginner',
        resources: [entry.Link],
        auth: entry.Auth
      }))
    }
  ]);

  const getCategoryFromTopics = (topics) => {
    if (!topics) return 'tools';
    const techKeywords = {
      frontend: ['react', 'vue', 'angular', 'javascript', 'typescript', 'css'],
      backend: ['node', 'express', 'python', 'java', 'spring', 'php'],
      database: ['mysql', 'mongodb', 'postgresql', 'redis', 'sql'],
      tools: ['docker', 'git', 'webpack', 'npm', 'yarn']
    };
    
    for (const [category, keywords] of Object.entries(techKeywords)) {
      if (keywords.some(keyword => 
        topics.some(topic => topic.toLowerCase().includes(keyword))
      )) {
        return category;
      }
    }
    return 'tools';
  };

  const fetchTechnologies = useCallback(async (source = 'github', query = '') => {
    setLoading(true);
    setError(null);
    
    try {
      const apiSource = apiSources.find(s => s.id === source);
      if (!apiSource) {
        throw new Error(`API source ${source} not found`);
      }

      let url = apiSource.endpoint;
      const params = new URLSearchParams();
      
      // Настраиваем параметры для каждого API
      switch(source) {
        case 'github':
          params.append('q', query || 'react javascript');
          params.append('sort', 'stars');
          params.append('order', 'desc');
          params.append('per_page', '10');
          break;
        case 'stackexchange':
          params.append('order', 'desc');
          params.append('sort', 'votes');
          params.append('tagged', query || 'javascript');
          params.append('site', 'stackoverflow');
          params.append('pagesize', '10');
          break;
        case 'publicapi':
          if (query) params.append('title', query);
          params.append('https', 'true');
          break;
      }
      
      url += `?${params.toString()}`;
      
      console.log(`🔍 Fetching from ${apiSource.name}:`, url);
      
      const response = await fetch(url, {
        headers: source === 'github' ? {
          'Accept': 'application/vnd.github.v3+json'
        } : {}
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const transformedData = apiSource.transform(data);
      
      console.log(`✅ Fetched ${transformedData.length} items from ${apiSource.name}`);
      return transformedData;

    } catch (err) {
      setError(`Не удалось загрузить данные: ${err.message}`);
      console.error('Ошибка загрузки:', err);
      
      // Возвращаем моковые данные в случае ошибки
      return getMockTechnologies();
    } finally {
      setLoading(false);
    }
  }, [apiSources]);

  const getMockTechnologies = () => {
    // Существующие моковые данные
    return [
      {
        id: 33,
        title: 'React',
        description: 'Библиотека для создания пользовательских интерфейсов',
        category: 'frontend',
        difficulty: 'beginner',
        resources: ['https://react.dev', 'https://ru.reactjs.org'],
        status: 'not-started',
        notes: ''
      },
      // ... остальные моковые данные
    ];
  };

  const searchTechnologies = useCallback(async (query, source = 'github') => {
    if (!query.trim()) {
      return [];
    }
    
    return await fetchTechnologies(source, query);
  }, [fetchTechnologies]);

  const getTechnologyDetails = useCallback(async (techId, source = 'github') => {
    setLoading(true);
    try {
      // В реальном приложении здесь будет запрос к API для получения деталей
      // Например: `https://api.github.com/repositories/${techId}`
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Возвращаем моковые детали
      return {
        id: techId,
        title: 'Technology Details',
        description: 'Detailed information about the technology',
        resources: [
          { name: 'Official Documentation', url: 'https://example.com/docs' },
          { name: 'GitHub Repository', url: 'https://github.com/example' },
          { name: 'Tutorial', url: 'https://example.com/tutorial' }
        ],
        stats: {
          stars: 1000,
          forks: 500,
          issues: 50
        }
      };
    } catch (err) {
      setError(`Failed to fetch details: ${err.message}`);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    fetchTechnologies,
    searchTechnologies,
    getTechnologyDetails,
    loading,
    error,
    apiSources
  };
}

export default useTechnologiesApi;