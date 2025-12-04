import './AchievementNotification.css';

function AchievementNotification({ achievement, onDismiss }) {
  return (
    <div className="achievement-notification">
      <div className="achievement-notification-content">
        <div className="achievement-icon">{achievement.icon}</div>
        <div className="achievement-text">
          <h4>Новое достижение!</h4>
          <h3>{achievement.title}</h3>
          <p>{achievement.description}</p>
        </div>
        <button className="dismiss-btn" onClick={onDismiss}>×</button>
      </div>
    </div>
  );
}

export default AchievementNotification;