"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { StackedHeadlineStatic, type HeadlineLine } from "./StackedHeadlineStatic";

// The animated version is its own chunk. Phones and tablets never download it.
const StackedHeadlineMotion = lazy(() => import("./StackedHeadlineMotion"));

export function StackedHeadline(props: {
  lines: HeadlineLine[];
  className?: string;
  as?: "h1" | "h2";
}) {
  const desktop = useIsDesktop();
  if (!desktop) return <StackedHeadlineStatic {...props} />;
  // While the animated chunk loads, the plain headline stays on screen.
  return (
    <Suspense fallback={<StackedHeadlineStatic {...props} />}>
      <StackedHeadlineMotion {...props} />
    </Suspense>
  );
}
