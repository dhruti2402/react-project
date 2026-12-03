const Input = ({type,placeholder,value,onChange,}) => {

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none 
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
    />
  );
}

export default Input;