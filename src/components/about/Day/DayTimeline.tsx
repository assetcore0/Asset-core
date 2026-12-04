"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { DayTimelineStatic } from "./DayTimelineStatic";

// The scroll-drawn line is its own chunk. Phones and tablets never download it.
const DayTimelineMotion = lazy(() => import("./DayTimelineMotion"));

export function DayTimeline() {
  const desktop = useIsDesktop();
  if (!desktop) return <DayTimelineStatic />;
  return (
    <Suspense fallback={<DayTimelineStatic />}>
      <DayTimelineMotion />
    </Suspense>
  );
}
