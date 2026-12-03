
const  Button = ({children,variant = "primary",size = "medium", onClick}) =>  {
  
    const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-500 text-white hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    small: "px-3 py-1 text-sm",
    medium: "px-5 py-2 text-base",
    large: "px-7 py-3 text-lg",
  };

  return (
    <button
       onClick={onClick}
      className={`rounded-md font-medium transition ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </button>
  );
}

export default Button;