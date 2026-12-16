import { useState } from "react";

function useLocalText(key) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  });

  function onChange(event) {
    const nextValue = event.currentTarget.value;
    setValue(nextValue);
    try {
      localStorage.setItem(key, nextValue);
    } catch {
      // Keep the input usable if browser storage is unavailable.
    }
  }

  return { value, onChange };
}

export function usePageNotes(page) {
  const goal = useLocalText(`madarik:${page}:goal`);
  const notes = useLocalText(`madarik:${page}:notes`);
  return { goal, notes };
}
