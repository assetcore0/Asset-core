"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { ReadinessCardStatic } from "./ReadinessCardStatic";

// The ticking version is its own chunk. Phones and tablets never download it.
const ReadinessCardMotion = lazy(() => import("./ReadinessCardMotion"));

export function ReadinessCard() {
  const desktop = useIsDesktop();
  if (!desktop) return <ReadinessCardStatic />;
  return (
    <Suspense fallback={<ReadinessCardStatic />}>
      <ReadinessCardMotion />
    </Suspense>
  );
}
