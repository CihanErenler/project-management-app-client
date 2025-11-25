import { useEffect } from "react";

const useClose = (ref: React.RefObject<HTMLElement>, onClose: () => void) => {
  useEffect(() => {
    const handlePressEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event?.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handlePressEscape);
    document.addEventListener("mousedown", handleClickOutside as EventListener);

    return () => {
      document.removeEventListener("keydown", handlePressEscape);
      document.removeEventListener(
        "mousedown",
        handleClickOutside as EventListener
      );
    };
  }, [ref, onClose]);
};

export default useClose;
