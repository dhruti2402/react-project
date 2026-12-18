
const Select = ({label,value,onChange,options}) => {

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500"
      >

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        
      </select>
    </div>
  );
}

export default Select;
