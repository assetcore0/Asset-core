"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { headlineClass, headlineLines } from "./WhyHeadlineStatic";

/** Desktop-only: each line slides up out of a mask when the section scrolls into view. */
export default function WhyHeadlineMotion() {
  const ref = useRef<HTMLHeadingElement>(null);
  // Watch the heading itself. The lines are translated out of sight inside a clipping mask,
  // so watching them directly would never report them as visible.
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <h2 ref={ref} className={headlineClass}>
      {headlineLines.map((line, i) => (
        // The bottom padding keeps descenders from being clipped by the mask.
        <span key={line.text} className="block overflow-hidden pb-[0.12em]">
          <motion.span
            className={cn("block", line.accent && "text-brand")}
            initial={{ y: "110%" }}
            animate={{ y: inView ? "0%" : "110%" }}
            transition={{ duration: 0.9, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
