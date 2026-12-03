import { useState } from "react";

const Dropdown = ({ options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-56">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full rounded-md border border-gray-300 bg-white p-3 text-left"
      >
        Select an option
        <span className="float-right">▼</span>
      </button>

      {isOpen && (
        <ul className="absolute mt-1 w-full rounded-md border bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => {
                onSelect(option);
                setIsOpen(false);
              }}
              className="cursor-pointer p-3 hover:bg-gray-100"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;