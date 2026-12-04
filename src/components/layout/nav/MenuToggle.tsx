"use client";

import { cn } from "@/lib/cn";

/** Hamburger that morphs into a cross. Two bars, so it stays light. */
export function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={onClick}
      className="relative grid size-11 place-items-center rounded-full bg-ink/5 transition hover:bg-ink/10 active:scale-95 lg:hidden"
    >
      <span
        aria-hidden
        className={cn(
          "absolute h-0.5 w-5 rounded-full bg-ink transition duration-300",
          open ? "rotate-45" : "-translate-y-1.5",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "absolute h-0.5 w-5 rounded-full bg-ink transition duration-300",
          open ? "-rotate-45" : "translate-y-1.5",
        )}
      />
    </button>
  );
}
