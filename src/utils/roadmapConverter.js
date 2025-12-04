// utils/roadmapConverter.js
export const convertToRoadmapFormat = (technologies, roadmapTitle, roadmapDescription) => {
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

export const convertFromRoadmapFormat = (roadmapData) => {
  // Если это старый формат (массив technologies)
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

  // Если это новый формат дорожной карты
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

  return [];
};

export const validateRoadmapStructure = (data) => {
  try {
    // Проверяем наличие обязательных полей
    if (!data) {
      return { valid: false, error: 'Файл пустой' };
    }

    // Проверяем формат дорожной карты
    if (data.roadmapTitle && Array.isArray(data.items)) {
      return { 
        valid: true, 
        format: 'roadmap',
        title: data.roadmapTitle,
        description: data.roadmapDescription,
        itemCount: data.items.length
      };
    }

    // Проверяем старый формат
    if (Array.isArray(data.technologies)) {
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