
import { useEffect } from "react";

const useEscapeKey = (onClose, isOpen) => {

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, [onClose, isOpen]);
}

export default useEscapeKey;
