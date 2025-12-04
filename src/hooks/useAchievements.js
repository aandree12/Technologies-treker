import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';

const ACHIEVEMENTS_CONFIG = [
  {
    id: 1,
    title: 'Первые шаги 🎯',
    description: 'Изучите свою первую технологию',
    condition: (techs) => techs.filter(t => t.status === 'completed').length >= 1,
    icon: '🎯'
  },
  {
    id: 2,
    title: 'Фронтенд энтузиаст ⚛️',
    description: 'Изучите 4 Frontend технологии',
    condition: (techs) => {
      const frontendCompleted = techs.filter(t => t.category === 'frontend' && t.status === 'completed').length;
      return frontendCompleted >= 4;
    },
    icon: '⚛️'
  },
  {
    id: 3,
    title: 'Бэкенд разработчик 🔧',
    description: 'Изучите 4 Backend технологии',
    condition: (techs) => {
      const backendCompleted = techs.filter(t => t.category === 'backend' && t.status === 'completed').length;
      return backendCompleted >= 4;
    },
    icon: '🔧'
  },
  {
    id: 4,
    title: 'Знаток баз данных 🗄️',
    description: 'Изучите 4 Database технологии',
    condition: (techs) => {
      const databaseCompleted = techs.filter(t => t.category === 'database' && t.status === 'completed').length;
      return databaseCompleted >= 4;
    },
    icon: '🗄️'
  },
  {
    id: 5,
    title: 'Мастер инструментов 🛠️',
    description: 'Изучите 4 Tools технологии',
    condition: (techs) => {
      const toolsCompleted = techs.filter(t => t.category === 'tools' && t.status === 'completed').length;
      return toolsCompleted >= 4;
    },
    icon: '🛠️'
  },
  {
    id: 6,
    title: 'Полное погружение 🏊‍♂️',
    description: 'Изучите 50% всех технологий (16 из 32)',
    condition: (techs) => {
      const completed = techs.filter(t => t.status === 'completed').length;
      return completed >= 16;
    },
    icon: '🏊‍♂️'
  },
  {
    id: 7,
    title: 'Эксперт Fullstack 🚀',
    description: 'Изучите все 32 технологии в трекере',
    condition: (techs) => techs.every(t => t.status === 'completed'),
    icon: '🚀'
  },
  {
    id: 8,
    title: 'Заметочник 📝',
    description: 'Добавьте заметки к 8+ технологиям',
    condition: (techs) => techs.filter(t => t.notes && t.notes.length > 10).length >= 8,
    icon: '📝'
  },
  {
    id: 9,
    title: 'Быстрый старт ⚡',
    description: 'Изучите 8 технологий за первую неделю',
    condition: (techs) => {
      return techs.filter(t => t.status === 'completed').length >= 8;
    },
    icon: '⚡'
  },
  {
    id: 10,
    title: 'Фронтенд мастер 🌟',
    description: 'Изучите все Frontend технологии (8 из 8)',
    condition: (techs) => {
      const frontendTechs = techs.filter(t => t.category === 'frontend');
      return frontendTechs.length > 0 && frontendTechs.every(t => t.status === 'completed');
    },
    icon: '🌟'
  },
  {
    id: 11,
    title: 'Бэкенд гуру 💻',
    description: 'Изучите все Backend технологии (8 из 8)',
    condition: (techs) => {
      const backendTechs = techs.filter(t => t.category === 'backend');
      return backendTechs.length > 0 && backendTechs.every(t => t.status === 'completed');
    },
    icon: '💻'
  },
  {
    id: 12,
    title: 'Администратор БД 📊',
    description: 'Изучите все Database технологии (8 из 8)',
    condition: (techs) => {
      const databaseTechs = techs.filter(t => t.category === 'database');
      return databaseTechs.length > 0 && databaseTechs.every(t => t.status === 'completed');
    },
    icon: '📊'
  }
];

function useAchievements(technologies) {
  const [unlockedAchievements, setUnlockedAchievements] = useLocalStorage('achievements', []);
  const [newAchievements, setNewAchievements] = useState([]);

  useEffect(() => {
    const newlyUnlocked = [];
    
    ACHIEVEMENTS_CONFIG.forEach(achievement => {
      const isUnlocked = unlockedAchievements.some(a => a.id === achievement.id);
      const conditionMet = achievement.condition(technologies);
      
      if (conditionMet && !isUnlocked) {
        const newAchievement = {
          ...achievement,
          unlockedAt: new Date().toISOString()
        };
        newlyUnlocked.push(newAchievement);
      }
    });

    if (newlyUnlocked.length > 0) {
      const updatedAchievements = [...unlockedAchievements, ...newlyUnlocked];
      setUnlockedAchievements(updatedAchievements);
      setNewAchievements(newlyUnlocked);
      
      setTimeout(() => {
        setNewAchievements(prev => prev.filter(ach => 
          !newlyUnlocked.some(newAch => newAch.id === ach.id)
        ));
      }, 5000);
    }
  }, [technologies, unlockedAchievements, setUnlockedAchievements]);

  const getAchievementProgress = (achievement) => {
    switch (achievement.id) {
      case 2:
        const frontendCompleted = technologies.filter(t => t.category === 'frontend' && t.status === 'completed').length;
        return Math.min(100, (frontendCompleted / 4) * 100);
      case 3:
        const backendCompleted = technologies.filter(t => t.category === 'backend' && t.status === 'completed').length;
        return Math.min(100, (backendCompleted / 4) * 100);
      case 4:
        const databaseCompleted = technologies.filter(t => t.category === 'database' && t.status === 'completed').length;
        return Math.min(100, (databaseCompleted / 4) * 100);
      case 5:
        const toolsCompleted = technologies.filter(t => t.category === 'tools' && t.status === 'completed').length;
        return Math.min(100, (toolsCompleted / 4) * 100);
      case 6:
        const completed = technologies.filter(t => t.status === 'completed').length;
        return Math.min(100, (completed / 16) * 100);
      case 8:
        const withNotes = technologies.filter(t => t.notes && t.notes.length > 10).length;
        return Math.min(100, (withNotes / 8) * 100);
      case 9:
        const quickStart = technologies.filter(t => t.status === 'completed').length;
        return Math.min(100, (quickStart / 8) * 100);
      default:
        return achievement.condition(technologies) ? 100 : 0;
    }
  };

  const dismissNewAchievement = (achievementId) => {
    setNewAchievements(prev => prev.filter(ach => ach.id !== achievementId));
  };

  return {
    unlockedAchievements,
    newAchievements,
    allAchievements: ACHIEVEMENTS_CONFIG,
    getAchievementProgress,
    dismissNewAchievement
  };
}

export default useAchievements;