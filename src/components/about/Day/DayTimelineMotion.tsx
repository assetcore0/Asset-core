"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { DayItems, trackClass } from "./DayItems";

/** Desktop-only: a green line fills down the timeline as you scroll through the day. */
export default function DayTimelineMotion() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className={trackClass} />
      <motion.div
        aria-hidden
        style={{ scaleY: fill }}
        className="absolute bottom-3 left-[13px] top-3 w-0.5 origin-top rounded-full bg-brand-mid"
      />
      <DayItems />
    </div>
  );
}
