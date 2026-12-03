import { useState } from "react";

import Button from "../components/Button/Button";
import Input from "../components/Input/Input";
import Form from "../components/Form/Form";
import Badge from "../components/Badge/Badge";
import Card from "../components/Card/Card";
import Dialog from "../components/Dialog/Dialog";
import Dropdown from "../components/DropDown/Dropdown";

const Task7_UIKit = () => {
  const [name, setName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const options = ["JavaScript", "React", "Node.js"];

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Welcome ${name}`);
  }

  return (
    <div className="min-h-screen space-y-8 bg-gray-100 p-8">
      <h1 className="text-3xl font-bold">
         Reusable UI Kit
      </h1>

      {/* Buttons */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Buttons</h2>

        <div className="flex gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Delete</Button>
        </div>
      </section>

      {/* Form */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Form</h2>

        <Form onSubmit={handleSubmit}>
          <Input
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button variant="primary">Submit</Button>
        </Form>
      </section>

      {/* Badges */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Badges</h2>

        <div className="flex gap-3">
          <Badge status="success">Active</Badge>
          <Badge status="warning">Pending</Badge>
          <Badge status="danger">Inactive</Badge>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Cards</h2>

        <Card title="User Profile">
          <p>Name: abc</p>
          <p>Email: abc@gmail.com</p>
          <Badge status="success">Active</Badge>
        </Card>
      </section>

      {/* Dropdown */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Dropdown</h2>

        <Dropdown
          options={options}
          onSelect={setSelectedOption}
        />

        <p className="mt-3">
          Selected: {selectedOption || "None"}
        </p>
      </section>

      {/* Dialog */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Dialog</h2>

        <Button onClick={() => setIsOpen(true)}>
          Open Dialog
        </Button>

        <Dialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        >
          <h2 className="text-xl font-bold">Hello!</h2>
          <p className="mt-2">This is our reusable dialog.</p>
        </Dialog>
      </section>
    </div>
  );
}

export default Task7_UIKit;