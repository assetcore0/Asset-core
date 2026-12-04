"use client";

import dynamic from "next/dynamic";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { HeroMockCard } from "./HeroMockCard";

// The motion layer is a separate chunk. Phones and tablets never download it.
const HeroMockMotion = dynamic(() => import("./HeroMockMotion"), {
  ssr: false,
  loading: () => <HeroMockCard />,
});

/** Simple static card below 1024px, animated version above it. */
export function HeroMock() {
  const desktop = useIsDesktop();
  return desktop ? <HeroMockMotion /> : <HeroMockCard />;
}
