"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { CtaButton } from "./CtaButton";

// The magnet is its own chunk. Phones and tablets never download it.
const CtaMagnet = lazy(() => import("./CtaMagnet"));

/** Same button everywhere. On desktop it gets the magnet; the plain button shows while that loads. */
export function CtaAction() {
  const desktop = useIsDesktop();
  if (!desktop) return <CtaButton />;
  return (
    <Suspense fallback={<CtaButton />}>
      <CtaMagnet>
        <CtaButton />
      </CtaMagnet>
    </Suspense>
  );
}
