import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import useTechnologies from './hooks/useTechnologies';
import useAchievements from './hooks/useAchievements';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import TechnologyList from './pages/TechnologyList';
import TechnologyDetail from './pages/TechnologyDetail';
import AddTechnology from './pages/AddTechnology';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';
import AchievementNotification from './components/AchievementNotification';

function App() {
  const {
    technologies,
    updateStatus,
    updateNotes,
    markAllCompleted,
    resetAll,
    importTechnologies,
    importRoadmap,
    exportRoadmap,
    getCurrentRoadmapInfo,
    getCategoryStats,
    addTechnology,
    deleteTechnology,
    updateTechnology,
    getTechnologyById,
    getStatistics,
    resetToInitial,
    exportData,
    progress,
    currentRoadmap
  } = useTechnologies();

  const {
    unlockedAchievements,
    newAchievements,
    dismissNewAchievement
  } = useAchievements(technologies);

  const [notification, setNotification] = useState(null);

  // Показать уведомление
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleImport = (importedData) => {
    try {
      const result = importRoadmap(importedData);
      showNotification(`✅ Импортировано ${result.count} технологий`, 'success');
      return result.success;
    } catch (error) {
      showNotification(`❌ Ошибка импорта: ${error.message}`, 'error');
      return false;
    }
  };

  const handleClearAllData = () => {
    if (window.confirm('Вы уверены, что хотите очистить все данные? Это действие нельзя отменить.')) {
      localStorage.removeItem('technologies');
      localStorage.removeItem('achievements');
      localStorage.removeItem('currentRoadmap');
      showNotification('🗑️ Все данные очищены', 'warning');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  const handleExportRoadmap = (title, description) => {
    try {
      exportRoadmap(title, description);
      showNotification('✅ Дорожная карта успешно экспортирована', 'success');
      return true;
    } catch (error) {
      showNotification(`❌ Ошибка экспорта: ${error.message}`, 'error');
      return false;
    }
  };

  return (
    <Router>
      <div className="App">
        {/* Уведомления */}
        {notification && (
          <div className={`notification notification-${notification.type}`}>
            {notification.message}
          </div>
        )}

        {/* Уведомления о достижениях */}
        {newAchievements.map(achievement => (
          <AchievementNotification
            key={achievement.id}
            achievement={achievement}
            onDismiss={() => dismissNewAchievement(achievement.id)}
          />
        ))}
        
        {/* Навигация с прогрессом */}
        <Navigation progress={progress} />
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  technologies={technologies}
                  unlockedAchievements={unlockedAchievements}
                  currentRoadmap={currentRoadmap}
                />
              } 
            />
            <Route 
              path="/technologies" 
              element={
                <TechnologyList 
                  technologies={technologies}
                  updateStatus={updateStatus}
                  updateNotes={updateNotes}
                  currentRoadmap={currentRoadmap}
                />
              } 
            />
            <Route 
              path="/technology/:techId" 
              element={
                <TechnologyDetail 
                  technologies={technologies}
                  updateStatus={updateStatus}
                  updateNotes={updateNotes}
                  getTechnologyById={getTechnologyById}
                  showNotification={showNotification}
                />
              } 
            />
            <Route 
              path="/add-technology" 
              element={
                <AddTechnology 
                  onAddTechnology={addTechnology}
                  technologies={technologies}
                  showNotification={showNotification}
                />
              } 
            />
            <Route 
              path="/statistics" 
              element={
                <Statistics 
                  technologies={technologies}
                  getCategoryStats={getCategoryStats}
                  unlockedAchievements={unlockedAchievements}
                  progress={progress}
                  getStatistics={getStatistics}
                />
              } 
            />
            <Route 
              path="/settings" 
              element={
                <Settings 
                  technologies={technologies}
                  onMarkAllCompleted={markAllCompleted}
                  onResetAll={resetAll}
                  onImport={handleImport}
                  onClearAllData={handleClearAllData}
                  onAddTechnology={addTechnology}
                  updateStatus={updateStatus}
                  exportRoadmap={handleExportRoadmap}
                  importRoadmap={importRoadmap}
                  getCurrentRoadmapInfo={getCurrentRoadmapInfo}
                  showNotification={showNotification}
                />
              } 
            />
          </Routes>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p>
              React Tracker © 2024 | Практическое занятие №4 | 
              Изучено: {technologies.filter(t => t.status === 'completed').length}/{technologies.length} | 
              Достижения: {unlockedAchievements.length}/12
              {currentRoadmap && ` | Карта: ${currentRoadmap.title}`}
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;