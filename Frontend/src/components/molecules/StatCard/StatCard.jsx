import './StatCard.css';

const StatCard = ({ icon, label, value, color = '#6366f1' }) => {
  return (
    <div className="stat-card" style={{ '--accent-color': color }}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__info">
        <span className="stat-card__value">{value}</span>
        <span className="stat-card__label">{label}</span>
      </div>
      <div className="stat-card__glow"></div>
    </div>
  );
};

export default StatCard;
