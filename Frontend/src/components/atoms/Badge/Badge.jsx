import './Badge.css';

const Badge = ({ status }) => {
  const getStatusClass = () => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'badge--confirmed';
      case 'pending':
        return 'badge--pending';
      case 'cancelled':
        return 'badge--cancelled';
      default:
        return 'badge--default';
    }
  };

  return (
    <span className={`badge ${getStatusClass()}`}>
      <span className="badge-dot"></span>
      {status}
    </span>
  );
};

export default Badge;
