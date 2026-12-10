"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the user's reduced-motion preference. Server renders `false`
 * (i.e. animations allowed) and the client corrects after mount, which is
 * safe because motion is only ever applied inside effects.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
