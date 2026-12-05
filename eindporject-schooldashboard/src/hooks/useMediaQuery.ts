import { useSyncExternalStore } from "react";

/** Geeft true terug zolang de media query klopt en luistert naar wijzigingen. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const lijst = window.matchMedia(query);
      lijst.addEventListener("change", onChange);
      return () => lijst.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
