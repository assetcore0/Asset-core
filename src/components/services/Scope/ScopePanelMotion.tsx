"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { panelClass, ScopeItems, type ScopeGroup } from "./ScopeItems";

/** Desktop-only: the rows slide in one after another when the panel scrolls into view. */
export default function ScopePanelMotion({ group, dark }: { group: ScopeGroup; dark: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  return (
    <div ref={ref} className={panelClass(dark)}>
      <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
        {group.title}
      </h3>
      <ScopeItems items={group.items} dark={dark} seen={seen} />
    </div>
  );
}
