const Button = ({ children, type = "button", variant = "primary", onClick }) => {
  const variants = {
    primary: "bg-green-600 hover:bg-green-700 text-white",
    secondary: "bg-white border-gray-300 text-gray-700 hover:bg-gray-50",
    outline: "border-2 border-green-500 text-green-500 hover:bg-green-50"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full py-2.5 rounded-lg font-semibold transition-all ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;