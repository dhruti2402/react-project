
const Input = ({label,type,placeholder,value,onChange,name,error}) => {

  return (
    <div className="flex flex-col gap-2">

      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}

export default Input;
