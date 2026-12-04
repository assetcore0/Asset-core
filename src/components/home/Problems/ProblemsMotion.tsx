"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { problemPairs, type ProblemPair } from "@/data/home";
import { ProblemRow } from "./ProblemRow";

function ObservedRow({ item, index }: { item: ProblemPair; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  // Fires once the row is well inside the screen, so the reveal is actually seen.
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <li ref={ref}>
      <ProblemRow item={item} index={index} seen={seen} />
    </li>
  );
}

/** Desktop version: as each row scrolls in, the problem is struck out and its answer slides in. */
export default function ProblemsMotion() {
  return (
    <div className="mt-12">
      <div
        aria-hidden
        className="hidden grid-cols-[3rem_1fr_3rem_1fr] gap-6 pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft lg:grid"
      >
        <span />
        <span>The problem</span>
        <span />
        <span>Our answer</span>
      </div>
      <ol className="border-b border-ink/15">
        {problemPairs.map((item, i) => (
          <ObservedRow key={item.title} item={item} index={i} />
        ))}
      </ol>
    </div>
  );
}
