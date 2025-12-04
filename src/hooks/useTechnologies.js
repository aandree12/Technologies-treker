import { useState, useEffect, useCallback } from 'react';

const initialTechnologies = [
  // Frontend (8 технологий)
  {
    id: 1,
    title: 'React Components',
    description: 'Изучение базовых компонентов и их жизненного цикла',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://react.dev/reference/react/Component'],
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'JSX Syntax',
    description: 'Освоение синтаксиса JSX и его особенностей',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://react.dev/learn/writing-markup-with-jsx'],
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'State Management',
    description: 'Работа с состоянием компонентов через useState',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://react.dev/reference/react/useState'],
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    title: 'Props System',
    description: 'Передача данных между компонентами через props',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://react.dev/learn/passing-props-to-a-component'],
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    title: 'Event Handling',
    description: 'Обработка событий в React компонентах',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://react.dev/learn/responding-to-events'],
    createdAt: new Date().toISOString()
  },
  {
    id: 6,
    title: 'Conditional Rendering',
    description: 'Условный рендеринг компонентов',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://react.dev/learn/conditional-rendering'],
    createdAt: new Date().toISOString()
  },
  {
    id: 7,
    title: 'React Hooks',
    description: 'Использование хуков для управления состоянием',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://react.dev/reference/react/hooks'],
    createdAt: new Date().toISOString()
  },
  {
    id: 8,
    title: 'React Router',
    description: 'Маршрутизация в одностраничных приложениях',
    status: 'not-started',
    notes: '',
    category: 'frontend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://reactrouter.com/en/main'],
    createdAt: new Date().toISOString()
  },

  // Backend (8 технологий)
  {
    id: 9,
    title: 'Node.js Basics',
    description: 'Основы серверного JavaScript и окружения',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://nodejs.org/docs/latest/api/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 10,
    title: 'Express Framework',
    description: 'Создание серверных приложений на Express.js',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://expressjs.com/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 11,
    title: 'REST API',
    description: 'Создание и использование RESTful API',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://restfulapi.net/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 12,
    title: 'Authentication',
    description: 'Системы аутентификации и авторизации',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://auth0.com/docs/get-started/authentication-and-authorization-flow'],
    createdAt: new Date().toISOString()
  },
  {
    id: 13,
    title: 'WebSockets',
    description: 'Реальное время с Socket.io и WebSockets',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://socket.io/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 14,
    title: 'GraphQL',
    description: 'Альтернатива REST с GraphQL и Apollo',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://graphql.org/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 15,
    title: 'Microservices',
    description: 'Архитектура микросервисов и коммуникация',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://microservices.io/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 16,
    title: 'Caching',
    description: 'Кэширование данных с Redis и стратегии',
    status: 'not-started',
    notes: '',
    category: 'backend',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://redis.io/'],
    createdAt: new Date().toISOString()
  },

  // Database (8 технологий)
  {
    id: 17,
    title: 'MongoDB',
    description: 'Работа с NoSQL базой данных и Mongoose ODM',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://www.mongodb.com/docs/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 18,
    title: 'PostgreSQL',
    description: 'Реляционная база данных и сложные запросы',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://www.postgresql.org/docs/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 19,
    title: 'Database Design',
    description: 'Проектирование схемы базы данных и отношений',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://www.lucidchart.com/pages/database-diagram/database-design'],
    createdAt: new Date().toISOString()
  },
  {
    id: 20,
    title: 'SQL Queries',
    description: 'Написание оптимизированных SQL запросы',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://www.w3schools.com/sql/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 21,
    title: 'Data Modeling',
    description: 'Продвинутое моделирование данных и оптимизация',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://www.ibm.com/topics/data-modeling'],
    createdAt: new Date().toISOString()
  },
  {
    id: 22,
    title: 'Indexing',
    description: 'Создание и оптимизация индексов в базах данных',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://use-the-index-luke.com/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 23,
    title: 'Transactions',
    description: 'ACID транзакции и управление concurrent доступом',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://www.postgresql.org/docs/current/tutorial-transactions.html'],
    createdAt: new Date().toISOString()
  },
  {
    id: 24,
    title: 'Data Migration',
    description: 'Миграции данных и управление схемой',
    status: 'not-started',
    notes: '',
    category: 'database',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://flywaydb.org/'],
    createdAt: new Date().toISOString()
  },

  // Tools (8 технологий)
  {
    id: 25,
    title: 'Git & GitHub',
    description: 'Система контроля версий и совместная работа',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'beginner',
    deadline: '',
    resources: ['https://git-scm.com/doc', 'https://docs.github.com/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 26,
    title: 'Webpack',
    description: 'Сборка и оптимизация фронтенд проектов',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://webpack.js.org/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 27,
    title: 'Docker',
    description: 'Контейнеризация приложений и развертывание',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://docs.docker.com/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 28,
    title: 'Testing (Jest)',
    description: 'Написание unit и integration тестов',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://jestjs.io/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 29,
    title: 'CI/CD',
    description: 'Непрерывная интеграция и доставка',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://www.redhat.com/en/topics/devops/what-is-ci-cd'],
    createdAt: new Date().toISOString()
  },
  {
    id: 30,
    title: 'Cloud Deployment',
    description: 'Развертывание на AWS, Heroku или других платформах',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://aws.amazon.com/', 'https://www.heroku.com/'],
    createdAt: new Date().toISOString()
  },
  {
    id: 31,
    title: 'Monitoring',
    description: 'Мониторинг приложений и логирование',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'intermediate',
    deadline: '',
    resources: ['https://prometheus.io/', 'https://www.elastic.co/what-is/elk-stack'],
    createdAt: new Date().toISOString()
  },
  {
    id: 32,
    title: 'Performance Optimization',
    description: 'Оптимизация производительности приложений',
    status: 'not-started',
    notes: '',
    category: 'tools',
    difficulty: 'advanced',
    deadline: '',
    resources: ['https://web.dev/learn/', 'https://developers.google.com/web/tools/lighthouse'],
    createdAt: new Date().toISOString()
  }
];

// Кастомный хук useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Ошибка чтения из localStorage ключа "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Ошибка записи в localStorage ключа "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

// Утилиты для работы с дорожными картами
const validateRoadmapStructure = (data) => {
  try {
    if (!data) {
      return { valid: false, error: 'Файл пустой' };
    }
    if (data.roadmapTitle && Array.isArray(data.items)) {
      return { 
        valid: true, 
        format: 'roadmap',
        title: data.roadmapTitle,
        description: data.roadmapDescription || '',
        itemCount: data.items.length
      };
    }
    if (data.technologies && Array.isArray(data.technologies)) {
      return { 
        valid: true, 
        format: 'technologies',
        itemCount: data.technologies.length
      };
    }

    // Проверяем массив верхнего уровня
    if (Array.isArray(data)) {
      return { 
        valid: true, 
        format: 'array',
        itemCount: data.length
      };
    }

    return { valid: false, error: 'Неверный формат файла. Ожидается дорожная карта с полями roadmapTitle и items' };
  } catch (error) {
    return { valid: false, error: `Ошибка валидации: ${error.message}` };
  }
};

const convertToRoadmapFormat = (technologies, roadmapTitle, roadmapDescription) => {
  return {
    roadmapTitle: roadmapTitle || "Моя дорожная карта",
    roadmapDescription: roadmapDescription || "Дорожная карта изучения технологий",
    version: "1.0",
    author: "Tech Tracker",
    exportedAt: new Date().toISOString(),
    totalItems: technologies.length,
    items: technologies.map(tech => ({
      id: tech.id,
      title: tech.title,
      description: tech.description,
      category: tech.category,
      status: tech.status,
      notes: tech.notes,
      difficulty: tech.difficulty,
      deadline: tech.deadline,
      resources: tech.resources || [],
      createdAt: tech.createdAt,
      lastUpdated: tech.lastUpdated || new Date().toISOString()
    }))
  };
};

const convertFromRoadmapFormat = (roadmapData) => {
  if (roadmapData.technologies && Array.isArray(roadmapData.technologies)) {
    return roadmapData.technologies.map(tech => ({
      ...tech,
      category: tech.category || 'other',
      status: tech.status || 'not-started',
      difficulty: tech.difficulty || 'beginner',
      resources: tech.resources || [],
      createdAt: tech.createdAt || new Date().toISOString()
    }));
  }

  if (roadmapData.items && Array.isArray(roadmapData.items)) {
    return roadmapData.items.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      category: item.category || 'other',
      status: item.status || 'not-started',
      notes: item.notes || '',
      difficulty: item.difficulty || 'beginner',
      deadline: item.deadline || '',
      resources: item.resources || [],
      createdAt: item.createdAt || new Date().toISOString(),
      lastUpdated: item.lastUpdated || new Date().toISOString()
    }));
  }

  // Если это массив верхнего уровня
  if (Array.isArray(roadmapData)) {
    return roadmapData.map(item => ({
      id: item.id || Math.random(),
      title: item.title || 'Без названия',
      description: item.description || '',
      category: item.category || 'other',
      status: item.status || 'not-started',
      notes: item.notes || '',
      difficulty: item.difficulty || 'beginner',
      deadline: item.deadline || '',
      resources: item.resources || [],
      createdAt: item.createdAt || new Date().toISOString(),
      lastUpdated: item.lastUpdated || new Date().toISOString()
    }));
  }

  return [];
};

function useTechnologies() {
  const [technologies, setTechnologies] = useLocalStorage('technologies', initialTechnologies);
  const [currentRoadmap, setCurrentRoadmap] = useLocalStorage('currentRoadmap', null);

  const updateStatus = useCallback((techId, newStatus) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, status: newStatus, lastUpdated: new Date().toISOString() } : tech
      )
    );
  }, [setTechnologies]);

  const updateNotes = useCallback((techId, newNotes) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, notes: newNotes, lastUpdated: new Date().toISOString() } : tech
      )
    );
  }, [setTechnologies]);

  const markAllCompleted = useCallback(() => {
    console.log('Начинаем массовое обновление всех технологий как изученных');
    
    let currentTechnologies;
    try {
      const data = localStorage.getItem('technologies');
      currentTechnologies = data ? JSON.parse(data) : technologies;
      console.log(`Найдено технологий для обновления: ${currentTechnologies.length}`);
    } catch (error) {
      console.error('Ошибка при чтении данных:', error);
      currentTechnologies = technologies;
    }

    const updatedTechnologies = currentTechnologies.map(tech => {
      console.log(`Обновляем: ${tech.title} -> completed`);
      return {
        ...tech,
        status: 'completed',
        lastUpdated: new Date().toISOString()
      };
    });

    setTechnologies(updatedTechnologies);
    
    try {
      localStorage.setItem('technologies', JSON.stringify(updatedTechnologies));
      console.log('💾 Данные успешно сохранены в localStorage');
    } catch (error) {
      console.error('❌ Ошибка при сохранении в localStorage:', error);
    }

    return updatedTechnologies;
  }, [technologies, setTechnologies]);

  const resetAll = useCallback(() => {
    console.log('🔄 Начинаем массовый сброс всех статусов');
    
    let currentTechnologies;
    try {
      const data = localStorage.getItem('technologies');
      currentTechnologies = data ? JSON.parse(data) : technologies;
      console.log(`📊 Найдено технологий для сброса: ${currentTechnologies.length}`);
    } catch (error) {
      console.error('❌ Ошибка при чтении данных:', error);
      currentTechnologies = technologies;
    }

    const updatedTechnologies = currentTechnologies.map(tech => {
      console.log(`🔄 Сбрасываем: ${tech.title} -> not-started`);
      return {
        ...tech,
        status: 'not-started',
        lastUpdated: new Date().toISOString()
      };
    });

    setTechnologies(updatedTechnologies);
    
    try {
      localStorage.setItem('technologies', JSON.stringify(updatedTechnologies));
      console.log('💾 Данные успешно сохранены в localStorage');
    } catch (error) {
      console.error('❌ Ошибка при сохранении в localStorage:', error);
    }

    return updatedTechnologies;
  }, [technologies, setTechnologies]);

  // Расчет прогресса
  const calculateProgress = useCallback(() => {
    if (technologies.length === 0) return 0;
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    return Math.round((completed / technologies.length) * 100);
  }, [technologies]);

  // Импорт дорожной карты (новая функция)
  const importRoadmap = useCallback((roadmapData) => {
    const validation = validateRoadmapStructure(roadmapData);
    
    if (!validation.valid) {
      throw new Error(validation.error);
    }
    
    const importedTechnologies = convertFromRoadmapFormat(roadmapData);
    
    if (importedTechnologies.length === 0) {
      throw new Error('Не удалось преобразовать данные дорожной карты');
    }
    
    setTechnologies(importedTechnologies);
    
    // Сохраняем метаданные дорожной карты
    if (validation.format === 'roadmap') {
      const roadmapMeta = {
        title: roadmapData.roadmapTitle,
        description: roadmapData.roadmapDescription,
        importedAt: new Date().toISOString(),
        itemCount: importedTechnologies.length
      };
      setCurrentRoadmap(roadmapMeta);
      localStorage.setItem('currentRoadmap', JSON.stringify(roadmapMeta));
    } else {
      // Для других форматов сохраняем базовую информацию
      setCurrentRoadmap({
        title: 'Импортированные технологии',
        description: `Импортировано ${importedTechnologies.length} технологий`,
        importedAt: new Date().toISOString(),
        itemCount: importedTechnologies.length
      });
    }
    
    return {
      success: true,
      count: importedTechnologies.length,
      format: validation.format,
      title: validation.title || 'Импортированные данные'
    };
  }, [setTechnologies, setCurrentRoadmap]);

  // Экспорт дорожной карты (новая функция)
  const exportRoadmap = useCallback((title, description) => {
    const roadmapTitle = title || (currentRoadmap?.title || "Моя дорожная карта");
    const roadmapDescription = description || (currentRoadmap?.description || "Дорожная карта изучения технологий");
    
    const roadmapData = convertToRoadmapFormat(technologies, roadmapTitle, roadmapDescription);
    
    const dataStr = JSON.stringify(roadmapData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `roadmap-${roadmapTitle.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    return roadmapData;
  }, [technologies, currentRoadmap]);

  // Получение текущей дорожной карты
  const getCurrentRoadmapInfo = useCallback(() => {
    return currentRoadmap;
  }, [currentRoadmap]);

  // Обновленная функция импорта (для обратной совместимости)
  const importTechnologies = useCallback((importedData) => {
    try {
      const result = importRoadmap(importedData);
      return result.success;
    } catch (error) {
      console.error('Ошибка импорта:', error);
      return false;
    }
  }, [importRoadmap]);

  // Получение прогресса по категории
  const getProgressByCategory = useCallback((category) => {
    const categoryTechs = technologies.filter(tech => tech.category === category);
    if (categoryTechs.length === 0) return 0;
    const completed = categoryTechs.filter(tech => tech.status === 'completed').length;
    return Math.round((completed / categoryTechs.length) * 100);
  }, [technologies]);

  // Получение статистики по категориям
  const getCategoryStats = useCallback(() => {
    const categories = ['frontend', 'backend', 'database', 'tools'];
    return categories.map(category => ({
      name: category,
      progress: getProgressByCategory(category),
      total: technologies.filter(tech => tech.category === category).length,
      completed: technologies.filter(tech => tech.category === category && tech.status === 'completed').length
    }));
  }, [technologies, getProgressByCategory]);

  // Добавление новой технологии
  const addTechnology = useCallback((newTechnology) => {
    // Находим максимальный ID среди существующих технологий
    const maxId = technologies.reduce((max, tech) => Math.max(max, tech.id), 0);
    
    const techWithId = {
      ...newTechnology,
      id: newTechnology.id || maxId + 1,
      createdAt: newTechnology.createdAt || new Date().toISOString(),
      status: newTechnology.status || 'not-started',
      notes: newTechnology.notes || '',
      difficulty: newTechnology.difficulty || 'beginner',
      deadline: newTechnology.deadline || '',
      resources: newTechnology.resources || ['']
    };
    
    setTechnologies(prev => [...prev, techWithId]);
    return techWithId;
  }, [technologies, setTechnologies]);

  // Удаление технологии
  const deleteTechnology = useCallback((techId) => {
    setTechnologies(prev => prev.filter(tech => tech.id !== techId));
  }, [setTechnologies]);

  // Обновление технологии
  const updateTechnology = useCallback((techId, updatedFields) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, ...updatedFields, lastUpdated: new Date().toISOString() } : tech
      )
    );
  }, [setTechnologies]);

  // Получение технологии по ID
  const getTechnologyById = useCallback((techId) => {
    return technologies.find(tech => tech.id === parseInt(techId));
  }, [technologies]);

  // Получение статистики
  const getStatistics = useCallback(() => {
    const total = technologies.length;
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    const inProgress = technologies.filter(tech => tech.status === 'in-progress').length;
    const notStarted = technologies.filter(tech => tech.status === 'not-started').length;

    return {
      total,
      completed,
      inProgress,
      notStarted,
      progressPercentage: calculateProgress(),
      hoursCompleted: completed * 8,
      hoursRemaining: (total - completed) * 8,
      hoursTotal: total * 8
    };
  }, [technologies, calculateProgress]);

  // Сброс к начальным данным
  const resetToInitial = useCallback(() => {
    setTechnologies(initialTechnologies);
    setCurrentRoadmap(null);
  }, [setTechnologies, setCurrentRoadmap]);

  // Экспорт данных (старый формат)
  const exportData = useCallback(() => {
    return {
      exportedAt: new Date().toISOString(),
      version: '1.1',
      technologies: technologies,
      statistics: getStatistics()
    };
  }, [technologies, getStatistics]);

  // Инициализация при первом запуске
  useEffect(() => {
    // Проверяем, есть ли данные в localStorage
    const data = localStorage.getItem('technologies');
    if (!data) {
      // Если нет, сохраняем начальные данные
      localStorage.setItem('technologies', JSON.stringify(initialTechnologies));
      console.log('📝 Инициализированы начальные данные технологий');
    } else {
      console.log('📁 Данные технологий загружены из localStorage');
    }
  }, []);

  return {
    technologies,
    updateStatus,
    updateNotes,
    markAllCompleted,
    resetAll,
    importTechnologies,
    importRoadmap,
    exportRoadmap,
    getCurrentRoadmapInfo,
    getProgressByCategory,
    getCategoryStats,
    addTechnology,
    deleteTechnology,
    updateTechnology,
    getTechnologyById,
    getStatistics,
    resetToInitial,
    exportData,
    progress: calculateProgress(),
    currentRoadmap
  };
}

export default useTechnologies;