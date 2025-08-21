const Button = ({ onClick, children, icon: Icon, active, className }) => {
  return (
    <div className={`button-cavity relative ${active ? 'favorites-active-light' : ''}`}>
      <button
        onClick={onClick}
        className={`start-button flex items-center ${className || ''}`}
      >
        {Icon && <Icon className="mr-2" size={20} />}
        {children}
      </button>
      {active && (
        <div className="favorites-light"></div>
      )}
    </div>
  );
};

export default Button;