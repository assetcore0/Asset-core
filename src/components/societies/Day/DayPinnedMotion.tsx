"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { DayCards, DayHeading } from "./DayCards";

/**
 * Desktop-only: the section stays pinned while you scroll, and the cards slide sideways instead.
 * The tall outer section is the scroll distance; the sticky inner one is what you see.
 */
export default function DayPinnedMotion() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });

  // How far the track must travel so its last card ends at the right edge. Measured on every frame.
  const x = useTransform(scrollYProgress, (v) => {
    const el = track.current;
    if (!el) return 0;
    return -v * Math.max(el.scrollWidth - window.innerWidth, 0);
  });

  return (
    <section
      ref={outer}
      id="a-day"
      className="on-deep relative h-[320vh] bg-brand-deep text-cream"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-12 overflow-hidden pt-24">
        {/* Same left edge as the page content. */}
        <div className="mx-auto w-full max-w-7xl px-8">
          <DayHeading />
        </div>
        <motion.ul
          ref={track}
          style={{ x }}
          className="flex w-max gap-6 pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-8 will-change-transform"
        >
          <DayCards />
        </motion.ul>
        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-8 bottom-8 h-0.5 origin-left rounded-full bg-brand"
        />
      </div>
    </section>
  );
}
