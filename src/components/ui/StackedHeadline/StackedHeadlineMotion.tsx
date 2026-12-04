"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import type { HeadlineLine } from "./StackedHeadlineStatic";

/** Desktop-only: each line slides up out of a mask once the heading is on screen. */
export default function StackedHeadlineMotion({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: HeadlineLine[];
  className?: string;
  as?: "h1" | "h2";
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Watch the wrapper, not the lines: they sit translated out of view inside a clipping mask,
  // so watching them would never report them as visible.
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref}>
      <Tag className={className}>
        {lines.map((line, i) => (
          // Bottom padding keeps descenders from being clipped by the mask.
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
      </Tag>
    </div>
  );
}
