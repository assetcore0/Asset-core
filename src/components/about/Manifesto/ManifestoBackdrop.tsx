"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { ManifestoBackdropStatic } from "./ManifestoBackdropStatic";

// The animated backdrop is its own chunk. Phones and tablets never download it.
const ManifestoBackdropMotion = lazy(() => import("./ManifestoBackdropMotion"));

export function ManifestoBackdrop() {
  const desktop = useIsDesktop();
  if (!desktop) return <ManifestoBackdropStatic />;
  return (
    <Suspense fallback={<ManifestoBackdropStatic />}>
      <ManifestoBackdropMotion />
    </Suspense>
  );
}
