function Button({ label, onClick, variant = "primary" }) {
  const cls = `btn btn--${variant}`;
  return (
    <button onClick={onClick} className={cls}>
      {label}
    </button>
  );
}

export default Button;
