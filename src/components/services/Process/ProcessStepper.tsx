"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import type { Step } from "./StepItems";
import { ProcessStepperStatic } from "./ProcessStepperStatic";

// The line-drawing version is its own chunk. Phones and tablets never download it.
const ProcessStepperMotion = lazy(() => import("./ProcessStepperMotion"));

export function ProcessStepper({ steps }: { steps: Step[] }) {
  const desktop = useIsDesktop();
  if (!desktop) return <ProcessStepperStatic steps={steps} />;
  return (
    <Suspense fallback={<ProcessStepperStatic steps={steps} />}>
      <ProcessStepperMotion steps={steps} />
    </Suspense>
  );
}
