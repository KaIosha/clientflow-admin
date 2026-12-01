import '../styles/Statcard.css';

const StatCard = ({ title, value, subtitle }) => {
  return (
    <div className="stat-card">
      <span className="stat-title">{title}</span>
      <h2 className="stat-value">{value}</h2>
      <p className="stat-subtitle">{subtitle}</p>
    </div>
  );
};

export default StatCard;