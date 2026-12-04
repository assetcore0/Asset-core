"use client";

import { lazy, Suspense } from "react";
import { useIsDesktop } from "@/lib/useIsDesktop";
import type { ScopeGroup } from "./ScopeItems";
import { ScopePanelStatic } from "./ScopePanelStatic";

// The slide-in version is its own chunk. Phones and tablets never download it.
const ScopePanelMotion = lazy(() => import("./ScopePanelMotion"));

export function ScopePanel({ group, dark }: { group: ScopeGroup; dark: boolean }) {
  const desktop = useIsDesktop();
  if (!desktop) return <ScopePanelStatic group={group} dark={dark} />;
  return (
    <Suspense fallback={<ScopePanelStatic group={group} dark={dark} />}>
      <ScopePanelMotion group={group} dark={dark} />
    </Suspense>
  );
}
