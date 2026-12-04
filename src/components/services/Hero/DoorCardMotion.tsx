"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import type { Audience } from "@/data/audience";
import { DoorCardContent, doorLinkClass } from "./DoorCardContent";

/** Desktop-only: while the cursor is over the card, a round "Explore" bubble trails it. */
export default function DoorCardMotion({ audience }: { audience: Audience }) {
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 24, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  return (
    <Link
      href={audience.href}
      className={doorLinkClass}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
    >
      <DoorCardContent audience={audience} />
      <motion.span
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-20"
      >
        <motion.span
          animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="-ml-12 -mt-12 grid size-24 place-items-center rounded-full bg-brand text-sm font-semibold text-ink shadow-xl"
        >
          Explore
        </motion.span>
      </motion.span>
    </Link>
  );
}
