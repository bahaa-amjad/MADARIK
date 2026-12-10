import { useState } from "react";

export default function useToggle(initialValue = false) {
  const [isOpen, setIsOpen] = useState(initialValue);

  function toggle() {
    setIsOpen((current) => !current);
  }

  return { isOpen, toggle, setIsOpen };
}
