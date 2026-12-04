"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { MissionTextStatic } from "./MissionTextStatic";

// The scroll-linked version is its own chunk. Phones and tablets never download it.
const MissionTextMotion = lazy(() => import("./MissionTextMotion"));

export function MissionText() {
  const desktop = useIsDesktop();
  if (!desktop) return <MissionTextStatic />;
  return (
    <Suspense fallback={<MissionTextStatic />}>
      <MissionTextMotion />
    </Suspense>
  );
}
