import { useRef } from "react";
import useEscapeKey from "../../hooks/useEscapeKey";

const Dialog = ({ isOpen, onClose, children }) => {

  const dialogRef = useRef(null);

  useEscapeKey(onClose, isOpen);

  if (!isOpen) {
    return null;
  }

  function handleOverlayClick(e) {
    if (!dialogRef.current.contains(e.target)) {
      onClose();
    }
  }

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 flex items-center justify-center bg-black/50">

      <div
        ref={dialogRef}
        className="w-80 rounded-lg bg-white p-6 shadow-lg">

        {children}

        <button
          onClick={onClose}
          className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Dialog;