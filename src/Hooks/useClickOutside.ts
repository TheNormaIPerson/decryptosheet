import { useEffect, useRef } from "react";

export const useClickOutside = <T extends Element>(cb: () => void) => {
  const elRef = useRef<T | null>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!elRef.current || !(e.target instanceof Node)) return;

      const contains = elRef.current.contains(e.target);
      if (!contains) cb();
    };
    document.addEventListener("click", handler);
    return () => {
      document.removeEventListener("click", handler);
    };
  }, []);
  return elRef;
};
