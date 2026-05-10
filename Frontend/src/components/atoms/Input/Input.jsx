import './Input.css';

const Input = ({ type = 'text', placeholder, value, onChange, icon, id, name }) => {
  return (
    <div className="input-wrapper">
      {icon && <span className="input-icon">{icon}</span>}
      <input
        id={id}
        name={name}
        type={type}
        className={`input ${icon ? 'input--with-icon' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
