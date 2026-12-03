import { useState } from "react";
import Dropdown from "../components/DropDown/Dropdown";

const  Task6_Dropdown = () => {
  const [selectedOption, setSelectedOption] = useState("");

  const options = ["JavaScript", "React", "Node.js", "MongoDB"];

  return (
    <div className="p-10">
      <h1 className="mb-4 text-2xl font-bold">
        Reusable Dropdown
      </h1>

      <Dropdown
        options={options}
        onSelect={setSelectedOption}
      />

      <p className="mt-5">
        Selected option:{" "}
        <strong>{selectedOption || "None"}</strong>
      </p>
    </div>
  );
}

export default Task6_Dropdown;