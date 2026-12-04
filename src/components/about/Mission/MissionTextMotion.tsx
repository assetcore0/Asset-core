"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { missionClass, missionStatement } from "./MissionTextStatic";

const words = missionStatement.split(" ");

function Word({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / words.length;
  const end = (index + 1) / words.length;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block pr-[0.25em]">
      {word}
    </motion.span>
  );
}

/** Desktop-only: the sentence lights up word by word as you scroll through it. */
export default function MissionTextMotion() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <h2 ref={ref} className={missionClass} aria-label={missionStatement}>
      {words.map((word, i) => (
        <Word key={`${word}-${i}`} word={word} index={i} progress={scrollYProgress} />
      ))}
    </h2>
  );
}
