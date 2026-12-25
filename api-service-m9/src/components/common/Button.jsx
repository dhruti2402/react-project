const Button = ({children,onClick,disabled = false,variant = "primary", type = "button",}) => {

  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-medium transition
        disabled:opacity-50 disabled:cursor-not-allowed
        ${styles[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;