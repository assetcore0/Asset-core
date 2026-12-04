"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { HeroBackdropStatic } from "./HeroBackdropStatic";

// The slideshow is its own chunk. Phones and tablets never download it, or the extra photos.
const HeroSlideshow = lazy(() => import("./HeroSlideshow"));

export function HeroBackdrop() {
  const desktop = useIsDesktop();
  if (!desktop) return <HeroBackdropStatic />;
  return (
    <Suspense fallback={<HeroBackdropStatic />}>
      <HeroSlideshow />
    </Suspense>
  );
}
