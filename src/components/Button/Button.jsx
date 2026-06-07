import styles from './Button.module.css';

function Button({ children, className = '', type = 'button', variant = 'primary', ...props }) {
  const buttonClassName = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  return (
    <button type={type} className={buttonClassName} {...props}>
      {children}
    </button>
  );
}

export default Button;
