"use client";

import { ArrowUp } from "@phosphor-icons/react";

/** Scrolls smoothly to the top, or jumps if the visitor prefers reduced motion. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="group inline-flex items-center gap-3 text-sm font-semibold text-cream/80 transition hover:text-cream"
    >
      Back to top
      <span className="grid size-10 place-items-center rounded-full border border-cream/25 transition duration-300 group-hover:-translate-y-1 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
        <ArrowUp size={18} weight="bold" aria-hidden />
      </span>
    </button>
  );
}
