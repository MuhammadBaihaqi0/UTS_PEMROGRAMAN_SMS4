import './Spinner.css';

const Spinner = ({ size = 'md' }) => {
  return (
    <div className={`spinner-container`}>
      <div className={`spinner spinner--${size}`}>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <p className="spinner-text">Memuat data...</p>
    </div>
  );
};

export default Spinner;
