import { useEffect, useState } from "react";

export default function useMockData(fileName, isValid, errorMessage) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const response = await fetch(import.meta.env.BASE_URL + "mock/" + fileName);
        if (!response.ok) throw new Error(errorMessage);

        const result = await response.json();
        if (!isValid(result)) throw new Error(errorMessage);

        if (active) setData(result);
      } catch {
        if (active) setError(errorMessage);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, [fileName, isValid, errorMessage]);

  return { data, error };
}
