"use client";

import { motion, useMotionValue, useSpring } from "motion/react";

/** Desktop-only: the button is pulled a little toward the cursor while it is nearby. */
export default function CtaMagnet({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 160, damping: 14, mass: 0.25 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  return (
    // The padding and negative margin widen the area that reacts, without moving the layout.
    <div
      className="-m-14 inline-block p-14"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ x: sx, y: sy }}>{children}</motion.div>
    </div>
  );
}
