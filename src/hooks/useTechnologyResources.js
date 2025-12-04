// src/hooks/useTechnologyResources.js
import { useState, useCallback } from 'react';

function useTechnologyResources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTechnologyResources = useCallback(async (techTitle) => {
    setLoading(true);
    setError(null);
    setResources([]);

    try {
      console.log(`🔍 Загрузка ресурсов для: ${techTitle}`);

      // Массив API источников
      const apis = [
        {
          name: 'GitHub',
          url: `https://api.github.com/search/repositories?q=${encodeURIComponent(techTitle)}&sort=stars&order=desc&per_page=5`,
          transform: (data) => data.items?.map(item => ({
            name: `GitHub: ${item.name}`,
            url: item.html_url,
            description: `⭐ ${item.stargazers_count} stars • ${item.language || 'Various'} • ${item.description || 'No description'}`,
            source: 'GitHub'
          })) || []
        },
        {
          name: 'Wikipedia',
          url: `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(techTitle.replace(/\s+/g, '_'))}`,
          transform: (data) => {
            if (data.type === 'standard') {
              return [{
                name: `Wikipedia: ${data.title}`,
                url: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(techTitle)}`,
                description: data.extract?.substring(0, 150) + '...' || 'Статья в Wikipedia',
                source: 'Wikipedia'
              }];
            }
            return [];
          }
        },
        {
          name: 'StackOverflow',
          url: `https://api.stackexchange.com/2.3/search?order=desc&sort=votes&tagged=${encodeURIComponent(techTitle.toLowerCase())}&site=stackoverflow&pagesize=3`,
          transform: (data) => data.items?.map(item => ({
            name: `StackOverflow: ${item.title.substring(0, 80)}${item.title.length > 80 ? '...' : ''}`,
            url: item.link,
            description: `👍 ${item.score} votes • ${item.answer_count} answers • ${item.view_count} views`,
            source: 'StackOverflow'
          })) || []
        },
        {
          name: 'PublicAPIs',
          url: `https://api.publicapis.org/entries?title=${encodeURIComponent(techTitle)}`,
          transform: (data) => data.entries?.map(entry => ({
            name: `API: ${entry.API}`,
            url: entry.Link,
            description: `${entry.Description?.substring(0, 100)}... • Category: ${entry.Category}`,
            source: 'Public APIs'
          })) || []
        }
      ];

      const allResults = [];
      const promises = [];

      // Выполняем запросы ко всем API параллельно
      for (const api of apis) {
        const promise = fetch(api.url, {
          headers: api.name === 'GitHub' ? {
            'Accept': 'application/vnd.github.v3+json',
          } : {}
        })
        .then(response => {
          if (!response.ok) {
            throw new Error(`API ${api.name} ответил с ошибкой: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          const transformed = api.transform(data);
          if (transformed && transformed.length > 0) {
            allResults.push(...transformed);
            console.log(`✅ ${api.name}: найдено ${transformed.length} ресурсов`);
          }
        })
        .catch(err => {
          console.log(`⚠️ Ошибка API ${api.name}:`, err.message);
          // Игнорируем ошибку отдельного API
        });

        promises.push(promise);
      }

      // Ждем завершения всех запросов
      await Promise.allSettled(promises);

      // Если ничего не найдено, используем резервные локальные данные
      if (allResults.length === 0) {
        console.log('📦 Используем локальные ресурсы');
        setResources(getLocalResources(techTitle));
      } else {
        // Ограничиваем количество результатов и убираем дубликаты
        const uniqueResults = Array.from(
          new Map(allResults.map(item => [item.url, item])).values()
        ).slice(0, 8); // Максимум 8 результатов
        
        setResources(uniqueResults);
      }

    } catch (err) {
      setError(`Ошибка загрузки ресурсов: ${err.message}`);
      console.error('Ошибка загрузки ресурсов:', err);
      
      // В случае ошибки используем локальные ресурсы
      setResources(getLocalResources(techTitle));
    } finally {
      setLoading(false);
    }
  }, []);

  // Функция для получения локальных ресурсов (резервный вариант)
  const getLocalResources = (techTitle) => {
    const localResources = {
      'React Components': [
        { 
          name: 'Официальная документация React', 
          url: 'https://react.dev/reference/react/Component',
          description: 'Документация по компонентам React',
          source: 'Локальная база'
        },
        { 
          name: 'React компоненты для начинающих', 
          url: 'https://ru.reactjs.org/docs/components-and-props.html',
          description: 'Руководство по компонентам React',
          source: 'Локальная база'
        }
      ],
      'Node.js Basics': [
        { 
          name: 'Официальная документация Node.js', 
          url: 'https://nodejs.org/docs/latest/api/',
          description: 'Полная документация Node.js API',
          source: 'Локальная база'
        }
      ],
      'React Hooks': [
        { 
          name: 'Документация по хукам', 
          url: 'https://react.dev/reference/react',
          description: 'Официальная документация React Hooks',
          source: 'Локальная база'
        }
      ],
      'Express Framework': [
        { 
          name: 'Официальная документация', 
          url: 'https://expressjs.com/',
          description: 'Документация Express.js',
          source: 'Локальная база'
        }
      ],
      'MongoDB': [
        { 
          name: 'Официальная документация', 
          url: 'https://www.mongodb.com/docs/',
          description: 'Документация MongoDB',
          source: 'Локальная база'
        }
      ]
    };

    return localResources[techTitle] || [
      { 
        name: 'Поиск в Google', 
        url: 'https://google.com/search?q=' + encodeURIComponent(techTitle + ' programming'),
        description: 'Поиск информации в Google',
        source: 'Google'
      },
      { 
        name: 'StackOverflow вопросы', 
        url: 'https://stackoverflow.com/questions/tagged/' + encodeURIComponent(techTitle.toLowerCase()),
        description: 'Вопросы и ответы на StackOverflow',
        source: 'StackOverflow'
      },
      { 
        name: 'GitHub репозитории', 
        url: 'https://github.com/search?q=' + encodeURIComponent(techTitle),
        description: 'Поиск репозиториев на GitHub',
        source: 'GitHub'
      }
    ];
  };

  return {
    resources,
    loading,
    error,
    fetchTechnologyResources
  };
}

export default useTechnologyResources;