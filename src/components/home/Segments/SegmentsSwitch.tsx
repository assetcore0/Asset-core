"use client";

import dynamic from "next/dynamic";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { SegmentsStatic } from "./SegmentsStatic";

// The interactive version is its own chunk. Phones and tablets never download it.
const SegmentsInteractive = dynamic(() => import("./SegmentsInteractive"), {
  ssr: false,
  loading: () => <SegmentsStatic />,
});

export function SegmentsSwitch() {
  const desktop = useIsDesktop();
  return desktop ? <SegmentsInteractive /> : <SegmentsStatic />;
}
