"use client";

import dynamic from "next/dynamic";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { WhyHeadlineStatic } from "./WhyHeadlineStatic";

// The animated version is its own chunk. Phones and tablets never download it.
const WhyHeadlineMotion = dynamic(() => import("./WhyHeadlineMotion"), {
  ssr: false,
  loading: () => <WhyHeadlineStatic />,
});

export function WhyHeadline() {
  const desktop = useIsDesktop();
  return desktop ? <WhyHeadlineMotion /> : <WhyHeadlineStatic />;
}
