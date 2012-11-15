import { useEffect, useState } from "react";

// Returns false on the first render and true a moment later,
// so the element can fade and slide in with a CSS transition.
export function useEntrance() {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasEntered(true), 20);
    return () => clearTimeout(timer);
  }, []);

  return hasEntered;
}
