"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { StepItems, stepTrackClass, type Step } from "./StepItems";

/** Desktop-only: when the stepper scrolls into view the line draws across and the steps pop in after it. */
export default function ProcessStepperMotion({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className={stepTrackClass} />
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: seen ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="absolute left-6 right-[calc(25%-46px)] top-[21px] hidden h-0.5 origin-left rounded-full bg-brand-mid lg:block"
      />
      <StepItems steps={steps} seen={seen} />
    </div>
  );
}
