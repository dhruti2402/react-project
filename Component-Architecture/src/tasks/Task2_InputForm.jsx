import { useState } from "react";

import Input from "../components/Input/Input";
import Form from "../components/Form/Form";
import Button from "../components/Button/Button";

const Task2_InputForm = () => {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <div className="p-6">
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Button>Submit</Button>
      </Form>
    </div>
  );
}

export default Task2_InputForm;