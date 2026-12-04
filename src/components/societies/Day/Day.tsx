"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { DayCarouselStatic } from "./DayCarouselStatic";

// The pinned scroll is its own chunk. Phones and tablets never download it.
const DayPinnedMotion = lazy(() => import("./DayPinnedMotion"));

export function Day() {
  const desktop = useIsDesktop();
  if (!desktop) return <DayCarouselStatic />;
  return (
    <Suspense fallback={<DayCarouselStatic />}>
      <DayPinnedMotion />
    </Suspense>
  );
}
