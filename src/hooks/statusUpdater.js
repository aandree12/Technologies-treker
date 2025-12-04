// utils/statusUpdater.js
export const updateAllStatuses = (newStatus) => {
  try {
    // Получаем данные
    const data = localStorage.getItem('technologies');
    if (!data) {
      alert('❌ Нет данных технологий');
      return false;
    }
    
    const technologies = JSON.parse(data);
    
    // Обновляем все статусы
    const updated = technologies.map(tech => ({
      ...tech,
      status: newStatus
    }));
    
    // Сохраняем
    localStorage.setItem('technologies', JSON.stringify(updated));
    
    // Показываем сообщение
    alert(newStatus === 'completed' 
      ? `✅ Обновлено ${updated.length} технологий! Страница перезагрузится.`
      : `🔄 Сброшено ${updated.length} технологий! Страница перезагрузится.`
    );
    
    // Перезагружаем страницу
    setTimeout(() => window.location.reload(), 1000);
    
    return true;
  } catch (error) {
    console.error('Ошибка:', error);
    alert('❌ Ошибка при обновлении статусов');
    return false;
  }
};