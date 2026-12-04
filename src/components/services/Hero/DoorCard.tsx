"use client";

import { lazy, Suspense } from "react";
import type { Audience } from "@/data/audience";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { DoorCardStatic } from "./DoorCardStatic";

// The cursor bubble is its own chunk. Phones and tablets never download it.
const DoorCardMotion = lazy(() => import("./DoorCardMotion"));

export function DoorCard({ audience }: { audience: Audience }) {
  const desktop = useIsDesktop();
  if (!desktop) return <DoorCardStatic audience={audience} />;
  return (
    <Suspense fallback={<DoorCardStatic audience={audience} />}>
      <DoorCardMotion audience={audience} />
    </Suspense>
  );
}
