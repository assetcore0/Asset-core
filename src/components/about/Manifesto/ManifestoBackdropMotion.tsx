"use client";

import { useRef } from "react";
import Image from "@/components/ui/Image";
import { motion, useScroll, useTransform } from "motion/react";
import { ringSizes } from "./ManifestoBackdropStatic";

/** Desktop-only: the photo drifts slower than the page and the rings grow as the section scrolls in. */
export default function ManifestoBackdropMotion() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const ringScale = useTransform(scrollYProgress, [0, 0.5], [0.55, 1]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y: photoY }} className="absolute -inset-y-[10%] inset-x-0">
        <Image
          src="/images/hero-society.jpg"
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-25"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep via-brand-deep/60 to-brand-deep" />
      {ringSizes.map((size, i) => (
        <motion.div
          key={size}
          className="absolute left-1/2 top-1/2 rounded-full border border-brand"
          style={{
            width: `${size}rem`,
            height: `${size}rem`,
            x: "-50%",
            y: "-50%",
            scale: ringScale,
            opacity: 0.22 - i * 0.06,
          }}
        />
      ))}
    </div>
  );
}
