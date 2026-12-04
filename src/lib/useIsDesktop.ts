"use client";

import { useSyncExternalStore } from "react";

/**
 * Heavy animation is desktop-only: 1024px and up, and only when the visitor
 * has not asked for reduced motion. Phones and tablets get the simple version.
 */
const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/** False on the server and on first paint, so the lightweight version always renders first. */
export function useIsDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
