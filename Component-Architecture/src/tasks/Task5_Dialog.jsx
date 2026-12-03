import { useState } from "react";
import Dialog from "../components/Dialog/Dialog";

const Task5_Dialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-10">
      <button
        onClick={() => setIsOpen(true)}
        className="rounded bg-blue-600 px-5 py-2 text-white"
      >
        Open Modal
      </button>

      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <h2 className="text-xl font-bold">Welcome!</h2>
        <p className="mt-2 text-gray-600">
          This is a reusable modal component.
        </p>
      </Dialog>
    </div>
  );
}

export default Task5_Dialog;