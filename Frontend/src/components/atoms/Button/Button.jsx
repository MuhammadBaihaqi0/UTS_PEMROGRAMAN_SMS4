import './Button.css';

const Button = ({ children, onClick, variant = 'primary', size = 'md', disabled = false, type = 'button' }) => {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
