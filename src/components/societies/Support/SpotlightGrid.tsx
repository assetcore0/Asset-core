"use client";

import { useEffect, useRef } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";

/**
 * Wraps the bento tiles. On desktop a soft green glow follows the cursor across the tiles.
 * It only sets two CSS variables on each tile, so there is no re-rendering. Phones do nothing.
 * The tiles themselves are ordinary server-rendered children marked with data-tile.
 */
export function SpotlightGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const desktop = useIsDesktop();

  useEffect(() => {
    const grid = ref.current;
    if (!desktop || !grid) return;
    const onMove = (e: MouseEvent) => {
      grid.querySelectorAll<HTMLElement>("[data-tile]").forEach((tile) => {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
        tile.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    grid.addEventListener("mousemove", onMove);
    return () => grid.removeEventListener("mousemove", onMove);
  }, [desktop]);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
