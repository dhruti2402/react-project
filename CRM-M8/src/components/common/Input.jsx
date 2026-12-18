
const Input = ({ label, value, onChange, placeholder, type = "text", required = false }) => {

    return (

        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 
                           focus:ring-2 focus:ring-blue-100"
            />
        </div>
    );
}

export default Input;
